const FOOTER_COLUMNS = [
  {
    title: 'WORKS',
    links: [
      { label: 'Seating', href: '#seating' },
      { label: 'Tables', href: '#tables' },
      { label: 'Lighting', href: '#lighting' },
      { label: 'Objects', href: '#objects' },
    ],
  },
  {
    title: 'STUDIO',
    links: [
      { label: 'Editorial Journal', href: '#' },
      { label: 'Architectural Services', href: '#' },
      { label: 'Care & Provenance', href: '#' },
      { label: 'Sustainability Index', href: '#' },
    ],
  },
  {
    title: 'DISCIPLINE',
    links: [
      { label: 'Terms of Studio', href: '#' },
      { label: 'Privacy Policy', href: '#' },
      { label: 'Instagram', href: '#' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-low border-t border-outline-variant/40 transition-colors duration-300 ease-out">
      <div className="w-full px-margin-mobile md:px-margin-desktop py-space-2xl md:py-space-4xl max-w-max-content-width mx-auto">
        {/* Top Row: Identity & Navigation Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-space-xl md:gap-gutter-desktop mb-space-2xl md:mb-space-3xl">
          {/* Brand Wordmark & Ethos */}
          <div className="md:col-span-5 space-y-space-sm">
            <div className="text-headline-md font-headline-md uppercase tracking-widest text-on-surface">
              Kin &amp; Form
            </div>
            <p className="text-body-sm font-body-sm text-on-surface-variant max-w-sm">
              Architectural furniture and spatial objects conceived at the intersection of
              Scandinavian reduction and Japanese craftsmanship.
            </p>
            <div className="pt-space-sm text-label-caps font-label-caps text-on-surface-variant">
              STUDIOS: KYOTO • COPENHAGEN
            </div>
          </div>

          {/* Links Grid */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-y-space-lg gap-x-space-md">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title} className="space-y-space-sm">
                <span className="text-label-caps font-label-caps text-on-surface block">
                  {column.title}
                </span>
                <ul className="space-y-2 text-body-sm font-body-sm">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        className="text-on-surface-variant hover:text-on-surface transition-colors duration-300"
                        href={link.href}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Hairline Rule */}
        <div className="border-t border-outline-variant/30 pt-space-lg flex flex-col md:flex-row justify-between items-start md:items-center text-label-caps font-label-caps text-on-surface-variant space-y-space-xs md:space-y-0">
          <div>
            © 2025 KIN &amp; FORM STUDIO. ALL RIGHTS RESERVED. ARCHITECTURAL OBJECTS &amp;
            SPATIAL ELEMENTS.
          </div>
          <div className="flex space-x-space-lg">
            <span>SPECIFICATION STANDARD DIN/ISO</span>
            <span>EST. 2018</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
