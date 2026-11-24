import { useState } from 'react'

type Props = {
  images: string[]
  title: string
}

function ProductGallery({ images, title }: Props) {
  const [active, setActive] = useState(0)

  return (
    <div className="flex flex-col gap-3">
      <img
        src={images[active]}
        alt={title}
        className="aspect-square w-full rounded-2xl border border-slate-200 bg-slate-100 object-contain"
      />

      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              className={`overflow-hidden rounded-xl border bg-slate-100 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                i === active
                  ? 'border-indigo-500 ring-2 ring-indigo-500/20'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <img
                src={src}
                alt=""
                loading="lazy"
                className="aspect-square w-full object-contain"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default ProductGallery