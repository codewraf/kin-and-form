import ProductCard from './ProductCard'
import products from '../data/products'

export default function CuratedArchive() {
  return (
    <section
      className="w-full max-w-max-content-width mx-auto px-margin-mobile md:px-margin-desktop py-space-2xl md:py-space-3xl"
      id="curated"
    >
      {/* Section Header with Ma (Negative Space) */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-2xl md:mb-space-3xl">
        <div>
          <span className="text-label-caps font-label-caps text-on-surface-variant block mb-space-2xs">
            PERMANENT WORKS
          </span>
          <h2 className="text-headline-lg-mobile md:text-headline-lg font-headline-lg text-on-surface">
            Curated Archive
          </h2>
        </div>
        <div className="mt-space-sm md:mt-0">
          <p className="text-body-sm font-body-sm text-on-surface-variant max-w-sm">
            Strict geometric proportioning, hand-honed stones, and kiln-dried architectural timber
            crafted for contemplative interiors.
          </p>
        </div>
      </div>

      {/* Asymmetrical Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-y-space-2xl md:gap-y-space-3xl md:gap-x-gutter-desktop">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
