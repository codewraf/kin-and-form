export default function MaterialPhilosophy() {
  return (
    <section className="w-full bg-surface-container-low border-y border-outline-variant/40 my-space-2xl md:my-space-4xl py-space-2xl md:py-space-4xl">
      <div className="max-w-max-content-width mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-space-xl md:gap-gutter-desktop items-center">
          {/* Image Slice */}
          <div className="md:col-span-5">
            <div className="aspect-[4/3] overflow-hidden bg-surface-container">
              <img
                className="w-full h-full object-cover"
                alt="Macro architectural detail of a hand-chiseled Japanese mortise and tenon wood joint meeting an unpolished dark basalt block."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEokde_7Tnw_T37xaUBPPMoBCvO_-rU_BLRWkEaP7OonwW1cz1-nfbWuK_1JL5p6pSBNtNCBVVxB0qibhnNPjQO8Ndtjy1lLulIJj6GGCir0KK5HT-EQDfhW58PQRYDNLuroVOIM74DPsqGAtJg8RJEw0cZzOTe5Zy3grdPN-fg0ldm9Rw-ryeMDSF-DsX4iuiJ_c9sq3t3Mnf7o-bS9XT9Q9qF5WZhvww6L7snHQJCi0BIw7WvWKZ"
              />
            </div>
          </div>

          {/* Editorial Statement */}
          <div className="md:col-span-6 md:col-start-7 flex flex-col justify-center space-y-space-md md:space-y-space-lg">
            <span className="text-label-caps font-label-caps text-on-surface-variant">
              MATERIAL PHILOSOPHY
            </span>
            <blockquote className="text-headline-md md:text-headline-lg font-headline-lg text-on-surface leading-tight font-normal">
              &ldquo;Sculpted for permanence. Raw timber, honed stone, and hand-finished
              bronze.&rdquo;
            </blockquote>
            <p className="text-body-md font-body-md text-on-surface-variant max-w-md">
              Every edition originates from singular blocks of certified forestry and stone
              quarries. Left unsealed to age gracefully in the atmosphere of your home.
            </p>
            <div>
              <a
                className="inline-flex items-center text-label-caps font-label-caps text-on-surface border-b border-on-surface pb-1 hover:opacity-60 transition-opacity duration-300"
                href="#"
              >
                READ JOURNAL EDITION&nbsp;&nbsp;→
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
