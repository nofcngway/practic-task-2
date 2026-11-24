import { Link } from '@tanstack/react-router'
import type { Product } from '../types/product'

function ProductCard({ product }: { product: Product }) {
  return (
    <Link
			to="/products/$id"
      params={{ id: String(product.id) }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
    >
      <img
        src={product.thumbnail}
        alt={product.title}
        loading="lazy"
        className="aspect-square w-full bg-slate-100 object-contain"
      />
      <div className="flex flex-1 flex-col justify-between gap-1.5 p-3 sm:gap-2 sm:p-4">
        <span className="line-clamp-2 text-sm font-medium text-slate-600 transition group-hover:text-indigo-600 sm:text-base">
          {product.title}
        </span>
        <span className="text-base font-bold text-slate-900 sm:text-lg">
          ${product.price}
        </span>
      </div>
    </Link>
  )
}

export default ProductCard