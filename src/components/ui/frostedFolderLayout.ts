import type { Moment, MomentPhoto } from '../../types'

export interface PolaroidSlot {
  xPercent: number
  yOffset: number
  rotateDeg: number
  zIndex: number
}

export const MAX_FOLDER_PHOTOS = 8

const FAN_PRESETS: Record<number, PolaroidSlot[]> = {
  1: [{ xPercent: 0, yOffset: -2, rotateDeg: -1.5, zIndex: 4 }],
  2: [
    { xPercent: -58, yOffset: 3, rotateDeg: -4, zIndex: 3 },
    { xPercent: 58, yOffset: -4, rotateDeg: 3.5, zIndex: 4 },
  ],
  3: [
    { xPercent: -96, yOffset: 5, rotateDeg: -5, zIndex: 2 },
    { xPercent: 0, yOffset: -6, rotateDeg: 1.5, zIndex: 4 },
    { xPercent: 96, yOffset: 3, rotateDeg: 4.5, zIndex: 3 },
  ],
  4: [
    { xPercent: -135, yOffset: 5, rotateDeg: -5.5, zIndex: 2 },
    { xPercent: -45, yOffset: -5, rotateDeg: 2.5, zIndex: 3 },
    { xPercent: 45, yOffset: 3, rotateDeg: -2, zIndex: 4 },
    { xPercent: 135, yOffset: -5, rotateDeg: 4.5, zIndex: 5 },
  ],
  5: [
    { xPercent: -108, yOffset: -80, rotateDeg: -4.5, zIndex: 2 },
    { xPercent: 0, yOffset: -86, rotateDeg: 1.5, zIndex: 3 },
    { xPercent: 108, yOffset: -78, rotateDeg: 4.5, zIndex: 4 },
    { xPercent: -60, yOffset: 68, rotateDeg: -3, zIndex: 5 },
    { xPercent: 60, yOffset: 66, rotateDeg: 3.5, zIndex: 6 },
  ],
  6: [
    { xPercent: -110, yOffset: -80, rotateDeg: -4.5, zIndex: 2 },
    { xPercent: 0, yOffset: -86, rotateDeg: 1, zIndex: 3 },
    { xPercent: 110, yOffset: -78, rotateDeg: 4.5, zIndex: 4 },
    { xPercent: -110, yOffset: 70, rotateDeg: -3.5, zIndex: 5 },
    { xPercent: 0, yOffset: 66, rotateDeg: -1, zIndex: 6 },
    { xPercent: 110, yOffset: 72, rotateDeg: 4, zIndex: 7 },
  ],
  7: [
    { xPercent: -114, yOffset: -82, rotateDeg: -4.5, zIndex: 2 },
    { xPercent: 0, yOffset: -88, rotateDeg: 1.5, zIndex: 3 },
    { xPercent: 114, yOffset: -80, rotateDeg: 4.5, zIndex: 4 },
    { xPercent: -156, yOffset: 70, rotateDeg: -4, zIndex: 5 },
    { xPercent: -52, yOffset: 66, rotateDeg: 2, zIndex: 6 },
    { xPercent: 52, yOffset: 72, rotateDeg: -2, zIndex: 7 },
    { xPercent: 156, yOffset: 68, rotateDeg: 4, zIndex: 8 },
  ],
  8: [
    { xPercent: -156, yOffset: -80, rotateDeg: -4.5, zIndex: 2 },
    { xPercent: -52, yOffset: -86, rotateDeg: 2, zIndex: 3 },
    { xPercent: 52, yOffset: -82, rotateDeg: -2, zIndex: 4 },
    { xPercent: 156, yOffset: -78, rotateDeg: 4.5, zIndex: 5 },
    { xPercent: -156, yOffset: 70, rotateDeg: -4, zIndex: 6 },
    { xPercent: -52, yOffset: 66, rotateDeg: 2, zIndex: 7 },
    { xPercent: 52, yOffset: 72, rotateDeg: -1.5, zIndex: 8 },
    { xPercent: 156, yOffset: 68, rotateDeg: 4, zIndex: 9 },
  ],
}

export function resolveFolderPhotos(moment: Moment): MomentPhoto[] {
  const custom = Array.isArray(moment.photos)
    ? moment.photos.filter((photo) => Boolean(photo && photo.src))
    : []

  if (custom.length === 0) {
    return [
      {
        src: moment.image,
        title: moment.title,
        subtitle: moment.rank ? `${moment.rank} · ${moment.event}` : moment.event,
        tag: 'PHOTO 01',
        alt: moment.alt,
      },
    ]
  }

  return custom.slice(0, MAX_FOLDER_PHOTOS).map((photo, index) => ({
    src: photo.src,
    title: photo.title || moment.title,
    subtitle: photo.subtitle ?? moment.event,
    tag: photo.tag || `PHOTO ${String(index + 1).padStart(2, '0')}`,
    alt: photo.alt || `${photo.title || moment.title} — ${moment.event}`,
  }))
}

export function computePolaroidFan(count: number): PolaroidSlot[] {
  const clamped = Math.max(1, Math.min(MAX_FOLDER_PHOTOS, Math.floor(count)))
  return FAN_PRESETS[clamped]
}
