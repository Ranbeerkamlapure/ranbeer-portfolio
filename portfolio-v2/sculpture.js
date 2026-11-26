import {
  BufferAttribute, BufferGeometry, OrthographicCamera, Points, Scene, ShaderMaterial, WebGLRenderer,
} from 'three'
import { pointTone, sampleFold } from './fold'

const vertexShader = `
  uniform float time;
  uniform float motion;
  uniform float assembled;
  uniform float pixelRatio;
  uniform float pointSize;
  attribute vec3 tone;
  attribute vec2 sampleUV;
  varying vec3 tint;
  varying float alpha;

  void main() {
    vec2 uv = sampleUV;
    vec3 pos = position;
    float seed = fract(sin(dot(uv, vec2(59.4, 127.1))) * 43758.5453);
    float set = smoothstep(0.0, 1.0, assembled * 1.4 - seed * .4);
    pos.x += (1.0 - set) * (seed - .5) * 1.1;
    pos.y += (1.0 - set) * (uv.y * .7 + (seed - .5) * .7);
    pos.z += (1.0 - set) * sin(seed * 38.0) * .55;
    float flex = sin(time * 1.48 + uv.x * 6.8 - uv.y * 1.7);
    pos.y += flex * motion * (.04 + .16 * sin(uv.x * 3.14));
    pos.z += sin(time * 1.32 - uv.x * 8.0 + uv.y * 2.1) * .18 * motion;
    vec4 view = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * view;
    gl_PointSize = pixelRatio * pointSize * (0.75 + .30 * tone.g + .12 * pos.z);
    tint = tone * (1.0 + flex * .065 * motion);
    alpha = (0.38 + tone.g * .54) * (.28 + .72 * set);
  }
`

const fragmentShader = `
  varying vec3 tint;
  varying float alpha;
  void main() {
    float radius = length(gl_PointCoord - vec2(.5));
    float coverage = 1.0 - smoothstep(.18, .5, radius);
    if (coverage < .015) discard;
    gl_FragColor = vec4(tint, alpha * coverage);
  }
`

export function mountSculpture(host, { compact }) {
  const renderer = new WebGLRenderer({
    alpha: true,
    antialias: false,
    powerPreference: compact ? 'low-power' : 'default',
  })

  const scene = new Scene()
  const camera = new OrthographicCamera(-4, 4, 3, -3, 0.1, 30)
  camera.position.set(0, 0, 12)
  const columns = compact ? 95 : 155
  const rows = compact ? 40 : 65
  const count = columns * rows
  const positions = new Float32Array(count * 3)
  const tones = new Float32Array(count * 3)
  const samples = new Float32Array(count * 2)

  for (let row = 0; row < rows; row++) {
    const v = (row / (rows - 1)) * 2 - 1
    for (let column = 0; column < columns; column++) {
      const u = column / (columns - 1)
      const i = row * columns + column
      const point = sampleFold(u, v)
      positions.set(point, i * 3)
      tones.set(pointTone(u, v, point[2]), i * 3)
      samples.set([u, v], i * 2)
    }
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(positions, 3))
  geometry.setAttribute('tone', new BufferAttribute(tones, 3))
  geometry.setAttribute('sampleUV', new BufferAttribute(samples, 2))

  const uniforms = {
    time: { value: 0 },
    motion: { value: 1 },
    assembled: { value: 0 },
    pixelRatio: { value: 1 },
    pointSize: { value: compact ? 2.55 : 3.3 },
  }
  const material = new ShaderMaterial({
    uniforms, vertexShader, fragmentShader, transparent: true, depthWrite: false,
  })
  const points = new Points(geometry, material)
  points.rotation.set(-0.21, -0.31, -0.38)
  scene.add(points)

  const canvas = renderer.domElement
  canvas.setAttribute('aria-hidden', 'true')
  host.append(canvas)

  let inView = false
  let lost = false
  let raf = 0
  let elapsed = 0
  let lastTime = null
  let lastDraw = null
  let slowFrames = 0
  let quality = 1
  let targetX = 0
  let targetY = 0
  let tiltX = 0
  let tiltY = 0
  let pointer = false

  function resize() {
    const { width, height } = host.getBoundingClientRect()
    if (!width || !height || lost) return
    const aspect = width / height
    const halfWidth = Math.max(3.55, 2.55 * aspect)
    camera.left = -halfWidth
    camera.right = halfWidth
    camera.top = halfWidth / aspect
    camera.bottom = -camera.top
    camera.updateProjectionMatrix()
    const ratio = Math.min(window.devicePixelRatio || 1, compact ? 1.15 : 1.4) * quality
    renderer.setPixelRatio(ratio)
    renderer.setSize(width, height, false)
    uniforms.pixelRatio.value = ratio
    draw()
  }

  function draw() {
    renderer.render(scene, camera)
    if (uniforms.assembled.value > 0.34) host.dataset.rendering = 'webgl'
  }

  function schedule() {
    if (!raf && inView && !lost && !document.hidden) raf = requestAnimationFrame(tick)
  }

  function tick(now) {
    raf = 0
    const delta = lastTime === null ? 0 : Math.min(64, now - lastTime)
    lastTime = now
    elapsed += delta
    uniforms.assembled.value = Math.min(elapsed / 680, 1)
    uniforms.time.value = elapsed / 1000
    // Give the entrance a breath, then settle unless someone engages with the hero.
    const rest = compact ? 1550 : 4300
    uniforms.motion.value = pointer ? 1 : Math.max(0, Math.min(1, (rest - elapsed) / 700))
    tiltX += (targetX - tiltX) * 0.13
    tiltY += (targetY - tiltY) * 0.13
    points.rotation.x = -0.21 + tiltY
    points.rotation.y = -0.31 + tiltX

    const interval = compact ? 32 : 0
    if (lastDraw === null || now - lastDraw >= interval) {
      draw()
      lastDraw = now
    }

    if (delta > 24) slowFrames++
    else slowFrames = Math.max(0, slowFrames - 1)
    if (slowFrames > 16 && quality === 1) {
      quality = 0.82
      resize()
    }

    if (elapsed < rest || pointer || Math.abs(tiltX) + Math.abs(tiltY) > 0.002) schedule()
    else lastTime = null
  }

  function halt() {
    cancelAnimationFrame(raf)
    raf = 0
    lastTime = null
    lastDraw = null
  }

  function move(event) {
    if (event.pointerType === 'touch') return
    const rect = host.getBoundingClientRect()
    const x = Math.max(-1, Math.min(1, (event.clientX - rect.left) / rect.width * 2 - 1))
    const y = Math.max(-1, Math.min(1, (event.clientY - rect.top) / rect.height * 2 - 1))
    targetX = x * 0.10
    targetY = y * 0.065
    pointer = true
    schedule()
  }

  function leave() {
    pointer = false
    targetX = 0
    targetY = 0
    schedule()
  }

  function visibility() {
    if (document.hidden) halt()
    else schedule()
  }

  function loseContext(event) {
    event.preventDefault()
    lost = true
    halt()
    host.dataset.rendering = 'fallback'
  }

  const hero = host.closest('section')
  const intersection = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting
    if (inView) schedule()
    else halt()
  })
  const observer = new ResizeObserver(resize)
  intersection.observe(host)
  observer.observe(host)
  if (!compact) {
    hero.addEventListener('pointermove', move, { passive: true })
    hero.addEventListener('pointerleave', leave)
  }
  document.addEventListener('visibilitychange', visibility)
  canvas.addEventListener('webglcontextlost', loseContext)
  resize()

  return () => {
    halt()
    observer.disconnect()
    intersection.disconnect()
    hero.removeEventListener('pointermove', move)
    hero.removeEventListener('pointerleave', leave)
    document.removeEventListener('visibilitychange', visibility)
    canvas.removeEventListener('webglcontextlost', loseContext)
    geometry.dispose()
    material.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
    canvas.remove()
    host.dataset.rendering = 'fallback'
  }
}
