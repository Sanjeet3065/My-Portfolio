import test from 'node:test'
import assert from 'node:assert/strict'
import contactHandler from '../api/contact.js'
import leetcodeHandler from '../api/leetcode.js'
import { extractClientIp, type ApiResponse } from '../src/server/httpTypes.js'

function createMockRes() {
  const headers: Record<string, string> = {}
  let statusCode = 200
  let jsonBody: unknown = null

  const res: ApiResponse = {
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
  }

  return {
    res,
    getStatus: () => statusCode,
    getHeaders: () => headers,
    getJson: () => jsonBody,
  }
}

test('extractClientIp handles proxy chains, header arrays, and socket fallback', () => {
  assert.equal(
    extractClientIp({ headers: { 'x-forwarded-for': '203.0.113.5, 10.0.0.1' } }),
    '203.0.113.5',
  )
  assert.equal(
    extractClientIp({ headers: { 'x-forwarded-for': ['198.51.100.9, 10.0.0.2'] } }),
    '198.51.100.9',
  )
  assert.equal(
    extractClientIp({ headers: {}, socket: { remoteAddress: '192.0.2.1' } }),
    '192.0.2.1',
  )
  assert.equal(extractClientIp({ headers: {} }), '')
})

test('api/contact rejects non-POST requests with 405 and Allow header', async () => {
  const mock = createMockRes()
  await contactHandler({ method: 'GET', headers: {} }, mock.res)
  assert.equal(mock.getStatus(), 405)
  assert.equal(mock.getHeaders().Allow, 'POST')
})

test('api/contact rejects malformed string JSON payload with 400', async () => {
  const mock = createMockRes()
  await contactHandler(
    {
      method: 'POST',
      headers: { 'x-forwarded-for': '127.0.0.21' },
      body: '{not-valid-json',
    },
    mock.res,
  )
  assert.equal(mock.getStatus(), 400)
})

test('api/contact rejects incomplete or invalid form fields with 400', async () => {
  const mock = createMockRes()
  await contactHandler(
    {
      method: 'POST',
      headers: { 'x-forwarded-for': '127.0.0.22' },
      body: {
        name: 'A',
        email: 'not-an-email',
        category: 'General Inquiry',
        message: 'hi',
        _elapsedMs: 5000,
      },
    },
    mock.res,
  )
  assert.equal(mock.getStatus(), 400)
})

test('api/leetcode rejects non-GET requests with 405 and Allow header', async () => {
  const mock = createMockRes()
  await leetcodeHandler({ method: 'POST', headers: {} }, mock.res)
  assert.equal(mock.getStatus(), 405)
  assert.equal(mock.getHeaders().Allow, 'GET')
})
