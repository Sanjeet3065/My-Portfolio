import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../api/chat.js'

function createMockRes() {
  const headers: Record<string, string> = {}
  let statusCode = 200
  let jsonBody: unknown = null

  return {
    res: {
      setHeader(name: string, value: string) {
        headers[name] = value
      },
      status(code: number) {
        statusCode = code
        return this
      },
      json(body: unknown) {
        jsonBody = body
        return this
      },
    },
    getStatus: () => statusCode,
    getHeaders: () => headers,
    getJson: () => jsonBody,
  }
}

test('api/chat rejects non-POST requests with 405 and Allow header', async () => {
  const mock = createMockRes()
  await handler({ method: 'GET', headers: {} }, mock.res)
  assert.equal(mock.getStatus(), 405)
  assert.equal(mock.getHeaders().Allow, 'POST')
})

test('api/chat rejects malformed string JSON payload with 400', async () => {
  const mock = createMockRes()
  await handler(
    {
      method: 'POST',
      headers: { 'x-forwarded-for': '127.0.0.10' },
      body: '{invalid-json',
    },
    mock.res,
  )
  assert.equal(mock.getStatus(), 400)
})

test('api/chat validates POST body and returns 400 on empty messages', async () => {
  const mock = createMockRes()
  await handler(
    {
      method: 'POST',
      headers: { 'x-forwarded-for': '127.0.0.11' },
      body: { messages: [] },
    },
    mock.res,
  )
  assert.equal(mock.getStatus(), 400)
})
