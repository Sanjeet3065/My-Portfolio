import test from 'node:test'
import assert from 'node:assert/strict'
import {
  computePolaroidFan,
  resolveFolderPhotos,
} from '../src/components/ui/frostedFolderLayout.js'
import type { Moment } from '../src/types/index.js'

const sampleMoment: Moment = {
  id: 'algo-arena',
  title: 'Algo Arena',
  event: 'Competitive Coding',
  rank: '1st Place',
  category: 'Award',
  issuer: 'Sunstone · SRMU',
  description: 'First place in university coding.',
  image: '/images/moments/algo-arena.webp',
  alt: 'Algo Arena certificate',
}

test('resolveFolderPhotos falls back to primary moment image when photos array is absent or empty', () => {
  const fromUndefined = resolveFolderPhotos(sampleMoment)
  assert.equal(fromUndefined.length, 1)
  assert.equal(fromUndefined[0].src, '/images/moments/algo-arena.webp')
  assert.equal(fromUndefined[0].title, 'Algo Arena')
  assert.equal(fromUndefined[0].tag, 'PHOTO 01')

  const fromEmpty = resolveFolderPhotos({ ...sampleMoment, photos: [] })
  assert.equal(fromEmpty.length, 1)
})

test('resolveFolderPhotos preserves custom photos and fills default tags up to 8 cards', () => {
  const custom = resolveFolderPhotos({
    ...sampleMoment,
    photos: [
      { src: '/img/1.jpg', title: 'Trophy', subtitle: 'Main stage' },
      { src: '/img/2.jpg', title: 'Certificate', tag: 'CERT 02' },
      { src: '/img/3.jpg', title: 'Team' },
      { src: '/img/4.jpg', title: 'Campus' },
      { src: '/img/5.jpg', title: 'Medal' },
      { src: '/img/6.jpg', title: 'Ceremony' },
      { src: '/img/7.jpg', title: 'Kit' },
      { src: '/img/8.jpg', title: 'Laptop' },
      { src: '/img/9.jpg', title: 'Extra Ignored Beyond 8' },
    ],
  })

  assert.equal(custom.length, 8)
  assert.equal(custom[0].tag, 'PHOTO 01')
  assert.equal(custom[1].tag, 'CERT 02')
  assert.equal(custom[2].subtitle, 'Competitive Coding')
  assert.equal(custom[7].src, '/img/8.jpg')
})

test('computePolaroidFan produces symmetric spread slots for 1 to 8 cards', () => {
  const one = computePolaroidFan(1)
  assert.equal(one.length, 1)
  assert.equal(one[0].xPercent, 0)

  const two = computePolaroidFan(2)
  assert.equal(two.length, 2)
  assert.ok(two[0].xPercent < 0 && two[1].xPercent > 0)
  assert.equal(two[0].xPercent, -two[1].xPercent)

  const four = computePolaroidFan(4)
  assert.equal(four.length, 4)
  assert.ok(four[0].xPercent < four[1].xPercent)
  assert.ok(four[1].xPercent < four[2].xPercent)
  assert.ok(four[2].xPercent < four[3].xPercent)

  const seven = computePolaroidFan(7)
  assert.equal(seven.length, 7)
  const topRow = seven.filter((slot) => slot.yOffset < 0)
  const bottomRow = seven.filter((slot) => slot.yOffset > 0)
  assert.equal(topRow.length, 3)
  assert.equal(bottomRow.length, 4)
  assert.equal(topRow[0].xPercent, -topRow[2].xPercent)
  assert.equal(bottomRow[0].xPercent, -bottomRow[3].xPercent)

  const eight = computePolaroidFan(8)
  assert.equal(eight.length, 8)
  assert.equal(eight.filter((slot) => slot.yOffset < 0).length, 4)
  assert.equal(eight.filter((slot) => slot.yOffset > 0).length, 4)
})
