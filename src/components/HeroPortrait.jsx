// The mask follows the original 960 x 1279 photo. Only the background is cut away.
const litEdge = `M 494 340 Q 511 347 524 340 L 522 346 Q 554 352 582 343
  Q 585 354 578 364 Q 590 371 619 368 L 600 374 Q 609 379 629 381
  L 615 382 Q 635 395 643 411 L 640 411 Q 660 449 662 484
  Q 668 521 621 555 Q 621 565 609 592 Q 610 616 595 614
  C 593 635 581 649 582 677 Q 615 687 622 724
  C 674 752 742 766 783 796 C 824 822 838 897 849 956 L 874 1100`

const silhouette = `${litEdge} L 111 1100 Q 141 925 171 848
  Q 185 805 218 784 Q 291 749 392 711 Q 400 702 404 687 L 413 674
  Q 396 644 392 612 Q 379 613 380 592 Q 369 566 368 544
  Q 337 498 351 441 L 356 428 L 346 419 L 363 414 L 354 410
  Q 377 400 383 381 L 377 384 Q 388 369 415 356
  Q 461 329 494 340 Z`

export default function HeroPortrait() {
  return (
    <svg
      data-hero="portrait"
      className="hero-portrait"
      viewBox="70 268 840 820"
      role="img"
      aria-label="Portrait of Ranbeer Kamlapure"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="hero-mono" colorInterpolationFilters="sRGB">
          <feColorMatrix values=".29 .96 .1 0 -.18  .29 .96 .1 0 -.18  .29 .96 .1 0 -.18  0 0 0 1 0" />
        </filter>
        <filter id="hero-soft"><feGaussianBlur stdDeviation="2" /></filter>
        <filter id="hero-spill"><feGaussianBlur stdDeviation="16" /></filter>
        <mask id="hero-cut">
          <path d={silhouette} fill="white" filter="url(#hero-soft)" />
        </mask>
        <linearGradient id="hero-shadow" gradientUnits="userSpaceOnUse" x1="325" x2="656">
          <stop stopColor="#030303" stopOpacity=".96" />
          <stop offset=".29" stopColor="#030303" stopOpacity=".46" />
          <stop offset=".66" stopColor="#030303" stopOpacity=".12" />
          <stop offset="1" stopColor="#030303" stopOpacity=".72" />
        </linearGradient>
        <linearGradient id="hero-falloff" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="335" y2="1060">
          <stop stopColor="white" stopOpacity=".65" />
          <stop offset=".19" stopColor="white" />
          <stop offset=".42" stopColor="white" stopOpacity=".96" />
          <stop offset=".54" stopColor="white" stopOpacity=".64" />
          <stop offset=".64" stopColor="white" stopOpacity=".32" />
          <stop offset=".83" stopColor="white" stopOpacity=".1" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <mask id="hero-fade" maskUnits="userSpaceOnUse" x="70" y="268" width="840" height="820">
          <rect x="70" y="268" width="840" height="820" fill="url(#hero-falloff)" />
        </mask>
        <linearGradient id="hero-light" gradientUnits="userSpaceOnUse" x1="480" x2="848">
          <stop stopColor="#2e1065" stopOpacity="0" />
          <stop offset=".34" stopColor="#6d28d9" />
          <stop offset=".54" stopColor="#b089ff" />
          <stop offset=".83" stopColor="#8548ff" />
          <stop offset="1" stopColor="#2e1065" stopOpacity="0" />
        </linearGradient>
        <pattern id="hero-ink" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(25)">
          <circle cx="3" cy="3" r="1.25" fill="#c4a3ff" />
        </pattern>
        <mask id="hero-print">
          <path d={litEdge} fill="none" stroke="white" strokeWidth="60" filter="url(#hero-spill)" />
        </mask>
      </defs>
      <g mask="url(#hero-fade)">
        <path d={litEdge} fill="none" stroke="url(#hero-light)" strokeWidth="20" filter="url(#hero-spill)" opacity=".34" />
        <g mask="url(#hero-cut)">
          <image href="/ranbeer-portrait.webp" width="960" height="1279" filter="url(#hero-mono)" />
          <rect width="960" height="1100" fill="url(#hero-shadow)" />
          <path d={litEdge} fill="none" stroke="url(#hero-light)" strokeWidth="36" filter="url(#hero-spill)" opacity=".58" />
          <path d={litEdge} fill="none" stroke="url(#hero-light)" strokeWidth="6" filter="url(#hero-soft)" />
          <rect width="960" height="1100" mask="url(#hero-print)" fill="url(#hero-ink)" opacity=".19" />
        </g>
      </g>
    </svg>
  )
}
