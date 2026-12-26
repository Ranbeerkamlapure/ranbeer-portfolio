import { useState } from 'react'

export default function PixelDesk() {
  const [lit, setLit] = useState(true)

  return (
    <button
      type="button"
      aria-label="Workspace lights"
      aria-pressed={lit}
      title={lit ? 'Turn off the monitors' : 'Turn on the monitors'}
      onClick={() => setLit(!lit)}
      className="pixel-desk"
    >
      <svg viewBox="0 0 64 32" shapeRendering="crispEdges" aria-hidden>
        {/* Dual monitors, stands and desk */}
        <path fill="#514567" d="M8 7h22v14H8zM32 5h23v16H32zM18 21h2v3h-2zM43 21h2v3h-2z" />
        <path fill="#100d19" d="M9 8h20v12H9zM33 6h21v14H33z" />
        <path fill="#786991" d="M8 7h22v1H8zM32 5h23v1H32zM15 23h8v1h-8zM40 23h8v1h-8z" />
        <g className="desk-code">
          <path fill="#251449" d="M9 8h20v12H9zM33 6h21v14H33z" />
          <path fill="#9766ee" d="M11 10h5v1h-5zM13 12h9v1h-9zM13 14h4v1h-4zM11 16h3v1h-3zM35 8h8v1h-8zM37 10h4v1h-4zM37 12h10v1H37zM39 14h6v1h-6zM35 17h4v1h-4z" />
          <path fill="#d7c0ff" d="M18 10h7v1h-7zM19 14h4v1h-4zM43 10h7v1h-7zM47 14h4v1h-4zM41 17h2v1h-2z" />
        </g>
        <path fill="#594972" d="M3 24h58v2H3zM6 26h2v6H6zM56 26h2v6h-2z" />
        <path fill="#9b86bb" d="M3 24h58v1H3zM55 20h4v4h-4zM59 21h1v2h-1z" />
        {/* Head resting on folded arms, hoodie and chair */}
        <path fill="#09080e" d="M14 24v-2h3v-3h2v-3h3v-1h6v2h3v2h6v1h4v2h3v2h2v8H23v-5h-2v-2h-7z" />
        <path fill="#403751" d="M18 19h1v-3h3v-1h6v1h-6v1h-2v2h-1v2h-1zM15 22h5v1h-5z" />
        <path fill="#8f6b7b" d="M27 19h2v3h-1v1h-4v-2h2v-1h1zM22 22h1v1h-1z" />
        <path fill="#382954" d="M19 23h9v-1h2v-3h6v1h4v2h3v2h2v8H27v-5h-3v-2h-5z" />
        <path fill="#8462bb" d="M29 21h1v-2h6v1h-5v2h-2zM36 20h4v1h-4zM40 22h3v1h-3zM20 23h6v1h-6z" />
        <path fill="#191425" d="M31 23h6v1h-6zM28 24h3v1h-3zM33 27h14v5H33z" />
        <path fill="#544965" d="M34 26h13v1H34zM47 27h1v5h-1z" />
      </svg>
    </button>
  )
}
