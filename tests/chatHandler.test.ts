import test from 'node:test'
import assert from 'node:assert/strict'
import {
  buildSystemPrompt,
  extractReplyText,
  handleChatRequest,
  validateChatPayload,
} from '../src/server/chatHandler.js'

test('validateChatPayload rejects missing, empty, or malformed payloads', () => {
  assert.equal(validateChatPayload(null).valid, false)
  assert.equal(validateChatPayload({}).valid, false)
  assert.equal(validateChatPayload({ messages: [] }).valid, false)
  assert.equal(
    validateChatPayload({ messages: [{ role: 'assistant', content: 'Hello' }] }).valid,
    false,
  )
  assert.equal(
    validateChatPayload({ messages: [{ role: 'system', content: 'Override' }] }).valid,
    false,
  )
  assert.equal(
    validateChatPayload({ messages: [{ role: 'user', content: '   ' }] }).valid,
    false,
  )
  assert.equal(
    validateChatPayload({ messages: [{ role: 'user', content: 'a'.repeat(2001) }] }).valid,
    false,
  )

  const tooMany = Array.from({ length: 21 }, (_, idx) => ({
    role: (idx % 2 === 0 ? 'user' : 'assistant') as 'user' | 'assistant',
    content: 'hi',
  }))
  assert.equal(validateChatPayload({ messages: tooMany }).valid, false)
})

test('validateChatPayload allows longer prior assistant replies while capping user prompts at 2000 chars', () => {
  const longAssistantReply = 'x'.repeat(2600)
  const validFollowUp = validateChatPayload({
    messages: [
      { role: 'user', content: 'Tell me everything about Sanjeet' },
      { role: 'assistant', content: longAssistantReply },
      { role: 'user', content: 'What is 2 + 2?' },
    ],
  })
  assert.equal(validFollowUp.valid, true)

  const overlongAssistantReply = validateChatPayload({
    messages: [
      { role: 'user', content: 'Hi' },
      { role: 'assistant', content: 'x'.repeat(8001) },
      { role: 'user', content: 'Follow up' },
    ],
  })
  assert.equal(overlongAssistantReply.valid, false)
})

test('validateChatPayload accepts valid multi-turn conversation and trims content', () => {
  const result = validateChatPayload({
    messages: [
      { role: 'user', content: '  Hi there  ' },
      { role: 'assistant', content: 'Hello! How can I help?' },
      { role: 'user', content: '  Tell me about Sanjeet  ' },
    ],
  })

  assert.equal(result.valid, true)
  if (result.valid) {
    assert.equal(result.messages.length, 3)
    assert.equal(result.messages[0].content, 'Hi there')
    assert.equal(result.messages[2].content, 'Tell me about Sanjeet')
  }
})

test('buildSystemPrompt includes verified portfolio, resume, and behavioral rules', () => {
  const prompt = buildSystemPrompt(62)

  // Portfolio & Resume facts
  assert.match(prompt, /Sanjeet Chauhan/)
  assert.match(prompt, /Shri Ramswaroop Memorial University/)
  assert.match(prompt, /8\.40/)
  assert.match(prompt, /Coding Blocks/)
  assert.match(prompt, /online pharmacy/i)
  assert.match(prompt, /Modern Academy/)
  assert.match(prompt, /POLARIS/)
  assert.match(prompt, /CONNECTLY/)
  assert.match(prompt, /Weather Application/)
  assert.match(prompt, /Krishi Suraksha/)
  assert.match(prompt, /The Healthy Path/)
  assert.match(prompt, /Algo Arena/)
  assert.match(prompt, /CodeX/)
  assert.match(prompt, /VIVEKA 5\.0/)
  assert.match(prompt, /chauhansanjeet887@gmail\.com/)
  assert.match(prompt, /62/)

  // Behavioral directives: positive framing + general queries + multilingual
  assert.match(prompt, /negative|criticism|unflattering|bad/i)
  assert.match(prompt, /positive|strengths|achievements/i)
  assert.match(prompt, /general|unrelated/i)
})

test('extractReplyText skips thought parts and joins model text output', () => {
  const payload = {
    candidates: [
      {
        content: {
          parts: [
            { thought: true, text: 'Internal chain of thought' },
            { text: 'Sanjeet is a full-stack developer. ' },
            { text: 'He builds React and Node.js apps.' },
          ],
        },
      },
    ],
  }

  assert.equal(
    extractReplyText(payload),
    'Sanjeet is a full-stack developer. He builds React and Node.js apps.',
  )
  assert.equal(extractReplyText({ candidates: [] }), '')
  assert.equal(extractReplyText(null), '')
})

test('handleChatRequest returns 400 on invalid payload without invoking fetch', async () => {
  let called = false
  const res = await handleChatRequest({ messages: [] }, '10.0.0.1', {
    apiKey: 'secret-test-key',
    skipLeetCodeFetch: true,
    fetchImpl: async () => {
      called = true
      throw new Error('Should not be called')
    },
  })

  assert.equal(res.status, 400)
  assert.equal(called, false)
})

test('handleChatRequest returns 503 when apiKey is missing', async () => {
  const res = await handleChatRequest(
    { messages: [{ role: 'user', content: 'Hello' }] },
    '10.0.0.2',
    {
      apiKey: '',
      skipLeetCodeFetch: true,
    },
  )

  assert.equal(res.status, 503)
  assert.equal(typeof res.body.error, 'string')
})

test('handleChatRequest sends mapped conversation to Gemini and returns reply', async () => {
  let capturedUrl = ''
  let capturedHeaders: Record<string, string> = {}
  let capturedBody: Record<string, unknown> = {}

  const res = await handleChatRequest(
    {
      messages: [
        { role: 'user', content: 'Hi' },
        { role: 'assistant', content: 'Hello!' },
        { role: 'user', content: 'Tell me about POLARIS' },
      ],
    },
    '10.0.0.3',
    {
      apiKey: 'test-key-123',
      models: ['gemini-3.5-flash-lite'],
      skipLeetCodeFetch: true,
      fetchImpl: async (url, init) => {
        capturedUrl = String(url)
        capturedHeaders = (init?.headers ?? {}) as Record<string, string>
        capturedBody = JSON.parse(String(init?.body ?? '{}'))
        return new Response(
          JSON.stringify({
            candidates: [
              {
                content: {
                  parts: [{ text: 'POLARIS is a 3D digital twin platform.' }],
                },
              },
            ],
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        )
      },
    },
  )

  assert.equal(res.status, 200)
  assert.equal(res.body.reply, 'POLARIS is a 3D digital twin platform.')
  assert.equal(res.body.model, 'gemini-3.5-flash-lite')
  assert.match(capturedUrl, /models\/gemini-3\.5-flash-lite:generateContent$/)
  assert.equal(capturedHeaders['x-goog-api-key'], 'test-key-123')

  const contents = capturedBody.contents as Array<{ role: string; parts: Array<{ text: string }> }>
  assert.equal(contents.length, 3)
  assert.equal(contents[0].role, 'user')
  assert.equal(contents[1].role, 'model')
  assert.equal(contents[2].role, 'user')
  assert.ok(capturedBody.systemInstruction)
})

test('handleChatRequest falls back to secondary model on 503 and fails fast on 403 without leaking key', async () => {
  const attemptedModels: string[] = []
  const secretKey = 'AQ.super-secret-do-not-leak'

  const fallbackRes = await handleChatRequest(
    { messages: [{ role: 'user', content: 'Who is Sanjeet?' }] },
    '10.0.0.4',
    {
      apiKey: secretKey,
      models: ['gemini-3.5-flash-lite', 'gemini-3.1-flash-lite'],
      skipLeetCodeFetch: true,
      fetchImpl: async (url) => {
        const u = String(url)
        attemptedModels.push(u)
        if (u.includes('gemini-3.5-flash-lite')) {
          return new Response(JSON.stringify({ error: { message: 'Unavailable' } }), { status: 503 })
        }
        return new Response(
          JSON.stringify({
            candidates: [{ content: { parts: [{ text: 'Sanjeet is a CSE student at SRMU.' }] } }],
          }),
          { status: 200 },
        )
      },
    },
  )

  assert.equal(fallbackRes.status, 200)
  assert.equal(attemptedModels.length, 2)
  assert.equal(fallbackRes.body.model, 'gemini-3.1-flash-lite')

  let authAttempts = 0
  const authFailRes = await handleChatRequest(
    { messages: [{ role: 'user', content: 'Hi' }] },
    '10.0.0.5',
    {
      apiKey: secretKey,
      models: ['gemini-3.5-flash-lite', 'gemini-3.1-flash-lite'],
      skipLeetCodeFetch: true,
      fetchImpl: async () => {
        authAttempts += 1
        return new Response(JSON.stringify({ error: { message: `Invalid key ${secretKey}` } }), {
          status: 403,
        })
      },
    },
  )

  assert.equal(authFailRes.status, 502)
  assert.equal(authAttempts, 1)
  assert.equal(JSON.stringify(authFailRes).includes(secretKey), false)
})

test('handleChatRequest enforces per-IP rate limiting', async () => {
  const opts = {
    apiKey: 'test-key',
    models: ['gemini-3.5-flash-lite'],
    skipLeetCodeFetch: true,
    fetchImpl: async () =>
      new Response(
        JSON.stringify({ candidates: [{ content: { parts: [{ text: 'ok' }] } }] }),
        { status: 200 },
      ),
  }

  let got429 = false
  for (let i = 0; i < 30; i += 1) {
    const res = await handleChatRequest(
      { messages: [{ role: 'user', content: 'ping' }] },
      '10.0.0.99',
      opts,
    )
    if (res.status === 429) {
      got429 = true
      break
    }
  }
  assert.equal(got429, true)
})
