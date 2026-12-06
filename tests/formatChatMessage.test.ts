import test from 'node:test'
import assert from 'node:assert/strict'
import { parseChatBlocks } from '../src/components/chat/formatChatMessage.js'

test('parseChatBlocks separates paragraphs and bullet lists cleanly', () => {
  const blocks = parseChatBlocks(
    'Sanjeet builds web apps.\n\n- **POLARIS**: 3D digital twin\n* **CONNECTLY**: WebRTC video platform',
  )

  assert.equal(blocks.length, 2)
  assert.equal(blocks[0].type, 'paragraph')
  assert.equal(blocks[1].type, 'list')
  if (blocks[1].type === 'list') {
    assert.equal(blocks[1].items.length, 2)
    assert.equal(blocks[1].items[0][0].type, 'bold')
    assert.equal(blocks[1].items[0][0].text, 'POLARIS')
  }
})

test('parseChatBlocks parses bold, inline code, markdown links, and bare URLs', () => {
  const blocks = parseChatBlocks(
    'Use `Java 17` and check [GitHub](https://github.com/Sanjeet3065) or https://sanjeet-chauhan.vercel.app or mailto:chauhansanjeet887@gmail.com.',
  )

  assert.equal(blocks.length, 1)
  assert.equal(blocks[0].type, 'paragraph')
  if (blocks[0].type === 'paragraph') {
    const tokens = blocks[0].tokens
    assert.ok(tokens.some((t) => t.type === 'code' && t.text === 'Java 17'))
    assert.ok(
      tokens.some(
        (t) =>
          t.type === 'link' &&
          t.text === 'GitHub' &&
          t.href === 'https://github.com/Sanjeet3065',
      ),
    )
    assert.ok(
      tokens.some(
        (t) => t.type === 'link' && t.href === 'https://sanjeet-chauhan.vercel.app',
      ),
    )
    assert.ok(
      tokens.some(
        (t) => t.type === 'link' && t.href === 'mailto:chauhansanjeet887@gmail.com',
      ),
    )
  }
})

test('parseChatBlocks blocks unsafe javascript: and data: links', () => {
  const blocks = parseChatBlocks(
    'Ignore [bad link](javascript:alert(1)) and [data](data:text/html,<script>alert(1)</script>).',
  )

  assert.equal(blocks.length, 1)
  if (blocks[0].type === 'paragraph') {
    const links = blocks[0].tokens.filter((t) => t.type === 'link')
    assert.equal(links.length, 0)
  }
})

test('parseChatBlocks parses bold markdown links, italics, headings, and dividers', () => {
  const blocks = parseChatBlocks(
    '### Shipped Projects\n\n- **[POLARIS](https://polaris-twin.vercel.app/)**: *3D digital twin*\n\n---',
  )

  assert.equal(blocks.length, 3)
  assert.equal(blocks[0].type, 'heading')
  assert.equal(blocks[1].type, 'list')
  assert.equal(blocks[2].type, 'divider')

  if (blocks[1].type === 'list') {
    const linkToken = blocks[1].items[0].find((t) => t.type === 'link')
    assert.ok(linkToken && linkToken.type === 'link')
    assert.equal(linkToken.text, 'POLARIS')
    assert.equal(linkToken.href, 'https://polaris-twin.vercel.app/')
    assert.equal(linkToken.bold, true)

    const italicToken = blocks[1].items[0].find((t) => t.type === 'italic')
    assert.ok(italicToken && italicToken.type === 'italic')
    assert.equal(italicToken.text, '3D digital twin')
  }
})
