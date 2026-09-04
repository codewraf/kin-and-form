import rooms from '../data/rooms'

export default function SpatialAtmospheres() {
  return (
    <section
      className="w-full max-w-max-content-width mx-auto px-margin-mobile md:px-margin-desktop py-space-2xl md:py-space-3xl"
      id="spaces"
    >
      <div className="flex justify-between items-baseline mb-space-xl md:mb-space-2xl">
        <div>
          <span className="text-label-caps font-label-caps text-on-surface-variant block mb-space-2xs">
            SPATIAL CONTEXTS
          </span>
          <h2 className="text-headline-lg-mobile md:text-headline-lg font-headline-lg text-on-surface">
            Spatial Atmospheres
          </h2>
        </div>
        <span className="text-label-caps font-label-caps text-on-surface-variant">01 — 03</span>
      </div>

      {/* 3-Column Spatial Roster */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-space-xl md:gap-gutter-desktop">
        {rooms.map((room) => (
          <div key={room.id} className="group cursor-pointer">
            <div className="aspect-[3/4] overflow-hidden bg-surface-container-low border border-outline-variant/30 relative">
              <img
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                alt={room.alt}
                src={room.image}
              />
              <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-300" />
            </div>
            <div className="mt-space-md">
              <div className="flex justify-between items-center">
                <h3 className="text-headline-sm font-headline-sm text-on-surface">{room.name}</h3>
                <span className="text-label-caps font-label-caps text-on-surface-variant group-hover:text-on-surface transition-colors duration-300">
                  →
                </span>
              </div>
              <p className="text-body-sm font-body-sm text-on-surface-variant mt-1">
                {room.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
