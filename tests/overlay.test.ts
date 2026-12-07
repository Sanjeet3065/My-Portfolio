import test from 'node:test'
import assert from 'node:assert/strict'
import { hasBlockingModalOpen, lockBackgroundRegions } from '../src/lib/overlay.js'

interface MockElement {
  attributes: Map<string, string>
  setAttribute(name: string, value: string): void
  removeAttribute(name: string): void
  hasAttribute(name: string): boolean
}

function createMockElement(): MockElement {
  const attributes = new Map<string, string>()
  return {
    attributes,
    setAttribute(name: string, value: string) {
      attributes.set(name, value)
    },
    removeAttribute(name: string) {
      attributes.delete(name)
    },
    hasAttribute(name: string) {
      return attributes.has(name)
    },
  }
}

test('lockBackgroundRegions reference-counts shared elements and releases cleanly', () => {
  const prevDocument = (globalThis as { document?: unknown }).document
  const elements: Record<string, MockElement> = {
    main: createMockElement(),
    'site-footer': createMockElement(),
    'site-header': createMockElement(),
    'portfolio-assistant': createMockElement(),
  }

  let blockingModalPresent = false

  ;(globalThis as { document?: unknown }).document = {
    getElementById: (id: string) => elements[id] ?? null,
    querySelector: (selector: string) =>
      selector === '[data-blocking-modal="true"]' && blockingModalPresent ? {} : null,
  }

  try {
    assert.equal(hasBlockingModalOpen(), false)
    blockingModalPresent = true
    assert.equal(hasBlockingModalOpen(), true)

    const releaseFirst = lockBackgroundRegions(['main', 'site-footer', 'portfolio-assistant'])
    assert.equal(elements.main.hasAttribute('inert'), true)
    assert.equal(elements['site-footer'].hasAttribute('inert'), true)
    assert.equal(elements['portfolio-assistant'].hasAttribute('inert'), true)
    assert.equal(elements['site-header'].hasAttribute('inert'), false)

    const releaseSecond = lockBackgroundRegions([
      'main',
      'site-footer',
      'site-header',
      'portfolio-assistant',
    ])
    assert.equal(elements['site-header'].hasAttribute('inert'), true)

    // Releasing the first lock keeps shared regions inert while the second lock is active
    releaseFirst()
    // Calling cleanup twice is idempotent and must not decrement twice
    releaseFirst()

    assert.equal(elements.main.hasAttribute('inert'), true)
    assert.equal(elements['site-footer'].hasAttribute('inert'), true)
    assert.equal(elements['site-header'].hasAttribute('inert'), true)
    assert.equal(elements['portfolio-assistant'].hasAttribute('inert'), true)

    releaseSecond()
    assert.equal(elements.main.hasAttribute('inert'), false)
    assert.equal(elements['site-footer'].hasAttribute('inert'), false)
    assert.equal(elements['site-header'].hasAttribute('inert'), false)
    assert.equal(elements['portfolio-assistant'].hasAttribute('inert'), false)
  } finally {
    if (prevDocument === undefined) {
      delete (globalThis as { document?: unknown }).document
    } else {
      ;(globalThis as { document?: unknown }).document = prevDocument
    }
  }
})
