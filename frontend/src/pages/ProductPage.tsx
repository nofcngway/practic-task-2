import { Link, useParams } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import ProductGallery from '../components/ProductGallery'
import { getProduct } from '../api/products'

const getOldPrice = (price: number, discountPercentage: number): string => {
	return (price / (1 - discountPercentage / 100)).toFixed(2)
}

function ProductPage() {
	const { id } = useParams({ from: '/products/$id' })
	const {
		data: product,
		isPending,
		isError,
		refetch,
	} = useQuery({
		queryKey: ['products', id],
		queryFn: () => getProduct(Number(id)),
	})

	const images = product
		? product.images?.length
			? product.images
			: [product.thumbnail].filter(Boolean)
		: []
	const hasDiscount = (product?.discountPercentage ?? 0) > 0
	const details = product
		? [
				['Бренд', product.brand],
				['Артикул', product.sku],
				['Гарантия', product.warrantyInformation],
				['Доставка', product.shippingInformation],
				['Возврат', product.returnPolicy],
			].filter(([, value]) => value)
		: []

	return (
		<div>
			<Link
				to='/products'
				className='inline-flex items-center rounded-lg text-sm font-medium text-slate-600 transition hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500'
			>
				← Назад к товарам
			</Link>

			{isPending && (
				<p className='py-12 text-center text-slate-500'>Загрузка товара...</p>
			)}

			{isError && (
				<div className='mt-6 rounded-2xl border border-red-200 bg-red-50 p-6 text-center'>
					<p className='text-sm text-red-700'>Не удалось загрузить товар</p>
					<button
						onClick={() => refetch()}
						className='mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2'
					>
						Повторить
					</button>
				</div>
			)}

			{product && (
				<>
					<div className='mt-6 grid gap-8 md:grid-cols-2 lg:gap-12'>
						<ProductGallery
							key={product.id}
							images={images}
							title={product.title}
						/>

						<div className='flex flex-col gap-4'>
							<h1 className='text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl'>
								{product.title}
							</h1>

							<p className='text-sm font-medium text-slate-600'>
								<span className='text-amber-500'>★</span> {product.rating}
							</p>

							<div className='flex flex-wrap items-center gap-3'>
								<span className='text-3xl font-bold text-slate-900'>
									${product.price}
								</span>
								{hasDiscount && (
									<>
										<span className='text-lg text-slate-400 line-through'>
											${getOldPrice(product.price, product.discountPercentage)}
										</span>
										<span className='rounded-full bg-indigo-50 px-2.5 py-0.5 text-sm font-medium text-indigo-600'>
											−{Math.round(product.discountPercentage)}%
										</span>
									</>
								)}
							</div>

							<p className='text-sm font-medium text-slate-600'>
								{product.availabilityStatus ?? 'В наличии'}: {product.stock} шт.
							</p>

							<p className='leading-relaxed text-slate-600'>
								{product.description}
							</p>

							{details.length > 0 && (
								<div className='divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm'>
									{details.map(([label, value]) => (
										<div
											key={label}
											className='flex items-center justify-between gap-4 px-4 py-3 text-sm'
										>
											<span className='text-slate-500'>{label}</span>
											<span className='text-right font-medium text-slate-900'>
												{value}
											</span>
										</div>
									))}
								</div>
							)}
						</div>
					</div>

					{(product.reviews?.length ?? 0) > 0 && (
						<section className='mt-12 sm:mt-16'>
							<h2 className='text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl'>
								Отзывы
							</h2>
							<ul className='mt-6 grid gap-4 md:grid-cols-2'>
								{product.reviews.map(review => (
									<li
										key={`${review.reviewerEmail}-${review.date}`}
										className='rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5'
									>
										<div className='flex items-center justify-between gap-4 text-sm'>
											<span className='font-medium text-slate-900'>
												{review.reviewerName}
											</span>
											<span className='font-medium text-slate-600'>
												<span className='text-amber-500'>★</span>{' '}
												{review.rating}
											</span>
										</div>
										<p className='mt-2 text-sm leading-relaxed text-slate-600'>
											{review.comment}
										</p>
									</li>
								))}
							</ul>
						</section>
					)}
				</>
			)}
		</div>
	)
}

export default ProductPage
