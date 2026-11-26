import { useRef } from 'react'
import { profile } from '../src/data/content'

function printPortrait(image, canvas) {
  if (!canvas || !image.naturalWidth) return
  const width = 108
  const height = Math.round(width * image.naturalHeight / image.naturalWidth)
  const sample = document.createElement('canvas')
  sample.width = width
  sample.height = height
  const input = sample.getContext('2d', { willReadFrequently: true })
  const print = canvas.getContext('2d')
  if (!input || !print) return
  input.drawImage(image, 0, 0, width, height)
  const { data } = input.getImageData(0, 0, width, height)

  const step = 6
  canvas.width = width * step
  canvas.height = height * step
  print.fillStyle = '#060a14'
  print.fillRect(0, 0, canvas.width, canvas.height)
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const start = 4 * (y * width + x)
      const light = Math.min(1, (data[start] * 0.213 + data[start + 1] * 0.715 + data[start + 2] * 0.072) / 235)
      const tone = Math.pow(light, 1.22)
      if (tone < 0.035) continue
      print.fillStyle = `rgb(${30 + tone * 109}, ${63 + tone * 115}, ${156 + tone * 99})`
      print.beginPath()
      print.arc((x + 0.5 + (y % 2 ? 0.25 : -0.25)) * step, (y + 0.5) * step, tone * 3.6 + 0.13, 0, Math.PI * 2)
      print.fill()
    }
  }
  canvas.dataset.ready = 'true'
}

export default function Portrait({ reducedMotion }) {
  const print = useRef(null)
  return (
    <section className="chapter about shell" id="human" aria-labelledby="about-title">
      <div className="chapter-rule"><span>The Human</span></div>
      <div className="about-grid">
        <figure className="portrait">
          <div className="portrait-frame" data-portrait-frame>
            <picture>
              <source type="image/webp" srcSet="/ranbeer-portrait-sm.webp 480w, /ranbeer-portrait.webp 960w" sizes="(max-width: 720px) 92vw, 44vw" />
              <img
                src="/ranbeer-portrait.jpg"
                alt="Ranbeer Kamlapure, outdoor waist-up portrait in a white shirt"
                width="960"
                height="1280"
                loading="lazy"
                decoding="async"
                onLoad={({ currentTarget }) => printPortrait(currentTarget, print.current)}
              />
            </picture>
            {!reducedMotion && (
              <canvas className="portrait-print" ref={(canvas) => {
                print.current = canvas
                const image = canvas?.parentElement.querySelector('img')
                if (image?.complete) printPortrait(image, canvas)
              }} aria-hidden="true" />
            )}
          </div>
          <figcaption>{profile.location}</figcaption>
        </figure>
        <div className="about-copy">
          <h2 id="about-title">Student Engineer. Full-Stack Developer. Problem Solver.</h2>
          <div className="about-paragraphs">
            {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
      </div>
    </section>
  )
}
