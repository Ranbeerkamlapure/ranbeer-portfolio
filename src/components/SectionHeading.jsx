export default function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <header className="max-w-3xl">
      {eyebrow && (
        <p
          data-reveal-heading
          className="section-label font-mono text-[11px] uppercase tracking-[0.2em]"
        >
          {eyebrow}
        </p>
      )}
      <h2
        data-reveal-heading
        data-split-title
        className="section-title mt-3"
      >
        {title}
      </h2>
      {subtitle && (
        <p
          data-reveal-heading
          className="mt-4 max-w-2xl text-base leading-relaxed text-silver sm:text-lg"
        >
          {subtitle}
        </p>
      )}
    </header>
  )
}
