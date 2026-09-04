export default function Hero() {
  return (
    <section className="relative w-full max-w-max-content-width mx-auto px-margin-mobile md:px-margin-desktop pt-space-md md:pt-space-xl pb-space-3xl md:pb-space-4xl">
      {/* Framing Container */}
      <div className="relative w-full aspect-[4/3] md:aspect-[21/10] overflow-hidden bg-surface-container-low">
        <img
          className="w-full h-full object-cover object-center filter brightness-[0.98]"
          alt="Sunlit, minimalist Japanese-Scandinavian architectural living room with floor-to-ceiling windows, raw concrete walls, and honed travertine floors."
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGbfduEGWS0P_U1EHA8IxPZbmCWdY7RMUqsn9ce_9nWzAMqi-ziD_qSl2ndGX-J_VzbdYpAknYRFypshZyYTmO8UO3g8EzmqTfEOlcIBUkK0BmxBmvNTTRFcn85kBmQ5y9Mk2sQxyqI6U682zuOyL4qAorMvYc3x7Snd3_swW0wMzr43cXTy5b69q9wtRV2xlKxH1UW7m4vtJkT8F45rsAM9LQggF3mTbv-voc6wqtSIx1rDzaCnO_"
        />
        {/* Floating Understated Headline Card */}
        <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:bottom-6 sm:left-6 md:bottom-12 md:left-12 max-w-lg bg-surface/90 backdrop-blur-md p-space-md sm:p-space-lg md:p-space-xl border border-outline-variant/30">
          <p className="text-label-caps font-label-caps text-on-surface-variant mb-space-xs">
            EDITION 04 — SPATIAL DIALOGUE
          </p>
          <h1 className="text-headline-lg-mobile md:text-headline-lg font-headline-lg text-on-surface tracking-tight mb-space-md">
            Living Forms
          </h1>
          <a
            className="inline-flex items-center text-body-sm font-body-sm text-on-surface border-b border-on-surface pb-0.5 hover:opacity-60 transition-opacity duration-300"
            href="#curated"
          >
            Explore pieces&nbsp;&nbsp;→
          </a>
        </div>
      </div>

      {/* Architectural Datum Strip */}
      <div className="mt-space-md flex flex-col sm:flex-row justify-between sm:items-center gap-space-2xs sm:gap-0 text-label-caps font-label-caps text-on-surface-variant border-b border-outline-variant/30 pb-space-sm">
        <span>PROVENANCE: KYOTO &amp; COPENHAGEN</span>
        <span className="hidden md:inline">NATURAL MATERIALS ONLY</span>
        <span>AUTUMN / WINTER 2025</span>
      </div>
    </section>
  )
}
