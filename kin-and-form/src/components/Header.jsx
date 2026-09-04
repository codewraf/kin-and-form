import { useState } from 'react'

const NAV_LINKS = [
  { href: '#seating', label: 'Seating' },
  { href: '#lighting', label: 'Lighting' },
  { href: '#tables', label: 'Tables' },
  { href: '#objects', label: 'Objects' },
  { href: '#spaces', label: 'Spaces' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 w-full z-50 bg-surface/90 backdrop-blur-md border-b border-outline-variant/40 transition-all duration-300 ease-out">
      <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop max-w-max-content-width mx-auto h-16 md:h-20">
        {/* Brand Logo / Anchor */}
        <a
          className="text-title-editorial font-title-editorial tracking-widest uppercase text-on-surface"
          href="#"
        >
          Kin &amp; Form
        </a>

        {/* Desktop Links (Sparse Category Navigation) */}
        <nav className="hidden md:flex items-center space-x-space-xl">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              className="text-label-caps font-label-caps text-on-surface-variant hover:text-on-surface transition-colors duration-300"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Trailing Action Icons / Meta */}
        <div className="flex items-center space-x-space-md md:space-x-space-lg">
          <span className="hidden lg:inline text-label-caps font-label-caps text-on-surface-variant tracking-wider">
            EUR (€)
          </span>
          <button
            aria-label="Search Collection"
            className="text-on-surface hover:opacity-70 transition-opacity duration-300 flex items-center"
            type="button"
          >
            <span className="material-symbols-outlined text-[20px]">search</span>
          </button>
          <a
            className="hidden sm:flex items-center text-on-surface hover:opacity-70 transition-opacity duration-300"
            href="#"
            aria-label="Account"
          >
            <span className="material-symbols-outlined text-[20px]">person</span>
          </a>
          <button
            className="hidden sm:flex items-center space-x-space-xs text-on-surface hover:opacity-70 transition-opacity duration-300"
            type="button"
          >
            <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
            <span className="text-label-caps font-label-caps ml-1">Cart (0)</span>
          </button>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden flex items-center text-on-surface"
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="material-symbols-outlined text-[24px]">
              {menuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile nav panel */}
      {menuOpen && (
        <nav className="md:hidden border-t border-outline-variant/40 bg-surface px-margin-mobile py-space-lg flex flex-col space-y-space-md">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              className="text-label-caps font-label-caps text-on-surface-variant hover:text-on-surface transition-colors duration-300"
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="flex items-center space-x-space-lg pt-space-sm border-t border-outline-variant/30">
            <a className="flex items-center space-x-space-xs text-on-surface" href="#">
              <span className="material-symbols-outlined text-[18px]">person</span>
              <span className="text-label-caps font-label-caps">Account</span>
            </a>
            <button className="flex items-center space-x-space-xs text-on-surface" type="button">
              <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
              <span className="text-label-caps font-label-caps">Cart (0)</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  )
}
