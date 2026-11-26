import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { Euler, Vector3 } from 'three'
import { pointTone, sampleFold } from './fold.js'

const width = 960
const height = 750
const pixelScale = width / 7.1
const rotation = new Euler(-0.21, -0.31, -0.38)
const pixels = Buffer.alloc(width * height * 4)
const point = new Vector3()

for (let row = 0; row < 65; row++) {
  const v = (row / 64) * 2 - 1
  for (let col = 0; col < 155; col++) {
    const u = col / 154
    const position = sampleFold(u, v)
    point.fromArray(position).applyEuler(rotation)
    const x = width / 2 + point.x * pixelScale
    const y = height / 2 - point.y * pixelScale
    const tone = pointTone(u, v, position[2])
    const radius = 1.8 + tone[1] * 0.4 + position[2] * 0.14
    for (let iy = Math.floor(y - radius); iy <= y + radius; iy++) {
      for (let ix = Math.floor(x - radius); ix <= x + radius; ix++) {
        if (ix < 0 || iy < 0 || ix >= width || iy >= height) continue
        const distance = Math.hypot(ix + 0.5 - x, iy + 0.5 - y)
        const alpha = Math.max(0, Math.min(1, (radius - distance) / 1.3)) * (0.42 + tone[1] * 0.52)
        const offset = (iy * width + ix) * 4
        const previous = pixels[offset + 3] / 255 * (1 - alpha)
        const blend = alpha + previous
        if (!blend) continue
        for (let channel = 0; channel < 3; channel++) {
          pixels[offset + channel] = (tone[channel] * 255 * alpha + pixels[offset + channel] * previous) / blend
        }
        pixels[offset + 3] = 255 * blend
      }
    }
  }
}

await sharp(pixels, { raw: { width, height, channels: 4 } })
  .webp({ quality: 87, alphaQuality: 85 })
  .toFile(fileURLToPath(new URL('./assets/fold.webp', import.meta.url)))
