export default function ProductCard({ product }) {
  const { name, material, price, image, alt, aspect, span, offset } = product

  return (
    <article className={`${span} ${offset} group cursor-pointer`}>
      <div className={`relative ${aspect} bg-surface-container-low overflow-hidden border border-outline-variant/30`}>
        <img
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.01]"
          src={image}
          alt={alt}
        />
        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="text-label-caps font-label-caps bg-surface text-on-surface px-space-sm py-space-2xs border border-outline-variant/40">
            Quick View
          </span>
        </div>
      </div>
      <div className="mt-space-md flex justify-between items-baseline gap-space-sm">
        <div>
          <h3 className="text-headline-sm font-headline-sm text-on-surface">{name}</h3>
          <p className="text-body-sm font-body-sm text-on-surface-variant mt-0.5">{material}</p>
        </div>
        <span className="text-body-md font-body-md text-on-surface font-normal whitespace-nowrap">
          {price}
        </span>
      </div>
    </article>
  )
}
