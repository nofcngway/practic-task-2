import { useQuery } from '@tanstack/react-query'
import { getProducts } from '../api/products'
import ProductCard from '../components/ProductCard'

function MainPage() {
	const { data, isPending, isError, refetch } = useQuery({
		queryKey: ['products'],
		queryFn: getProducts,
	})

	return (
		<div>
			<h1 className='text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl'>
				Все товары
			</h1>

			<div className='mt-6 sm:mt-8'>
				{isPending && (
					<p className='py-12 text-center text-slate-500'>Загрузка...</p>
				)}

				{isError && (
					<div className='rounded-2xl border border-red-200 bg-red-50 p-6 text-center'>
						<p className='text-sm text-red-700'>Не удалось загрузить товары</p>
						<button
							onClick={() => refetch()}
							className='mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2'
						>
							Повторить
						</button>
					</div>
				)}

				{data && data.length === 0 && (
					<p className='py-12 text-center text-slate-500'>Товаров пока нет</p>
				)}

				{data && data.length > 0 && (
					<div className='grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-6'>
						{data.map(product => (
							<ProductCard key={product.id} product={product} />
						))}
					</div>
				)}
			</div>
		</div>
	)
}

export default MainPage
