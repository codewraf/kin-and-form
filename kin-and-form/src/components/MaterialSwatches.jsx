import swatches from '../data/swatches'

export default function MaterialSwatches() {
  return (
    <section className="w-full max-w-max-content-width mx-auto px-margin-mobile md:px-margin-desktop py-space-xl md:py-space-2xl border-t border-outline-variant/30">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-lg">
        <div>
          <span className="text-label-caps font-label-caps text-on-surface-variant block mb-1">
            TACTILE SAMPLES
          </span>
          <p className="text-headline-sm font-headline-sm text-on-surface">Material Palette 2025</p>
        </div>

        <div className="flex flex-wrap items-center gap-space-md sm:gap-space-lg">
          {swatches.map((swatch) => (
            <div key={swatch.id} className="flex items-center space-x-space-xs">
              <div
                className="w-8 h-8 border border-outline-variant/60"
                style={{ backgroundColor: swatch.hex }}
                title={swatch.title}
              />
              <span className="text-label-sm font-label-sm text-on-surface-variant">
                {swatch.label}
              </span>
            </div>
          ))}
        </div>

        <a
          className="text-label-caps font-label-caps text-on-surface border-b border-on-surface pb-0.5 hover:opacity-60 transition-opacity whitespace-nowrap"
          href="#"
        >
          Order Sample Folio →
        </a>
      </div>
    </section>
  )
}
