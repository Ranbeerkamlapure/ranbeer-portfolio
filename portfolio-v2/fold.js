const PI = Math.PI

// One open ribbon. The across-ribbon angle folds back over the S-shaped spine.
export function sampleFold(u, v) {
  const turn = PI * (0.15 + u * 1.1) + Math.sin(u * PI * 2) * 0.92
  const width = 0.25 + 1.15 * Math.pow(Math.sin(u * PI), 0.67)
  const fold = Math.sin(v * PI * 1.23 + u * 9.0) * (0.19 + 0.50 * Math.sin(u * PI))
  const spineX = (u - 0.5) * 5.9
  const spineY = Math.sin(u * PI * 1.78 - 0.55) * 1.39
  const spineZ = Math.cos(u * PI * 1.62) * 0.53
  const across = v * width

  return [
    spineX - across * 0.42 + 0.18 * Math.sin(v * PI + u * 9.0),
    spineY + Math.cos(turn) * across - Math.sin(turn) * fold,
    spineZ + Math.sin(turn) * across + Math.cos(turn) * fold,
  ]
}

export function pointTone(u, v, z) {
  const edge = Math.pow(Math.abs(v), 3)
  const ridge = 0.5 + 0.5 * Math.sin(u * 12.8 + v * 4.1)
  const light = Math.min(1, Math.max(0, 0.22 + ridge * 0.47 + z * 0.22))
  const violet = edge * (0.35 + 0.65 * u)

  return [
    (37 + 113 * light + 114 * violet) / 255,
    (82 + 139 * light - 71 * violet) / 255,
    (213 + 42 * light) / 255,
  ]
}
