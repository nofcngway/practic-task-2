import { Link } from '@tanstack/react-router'

function NotFoundPage() {
	return (
		<div className='flex flex-1 flex-col items-center justify-center text-center'>
			<p className='text-6xl font-bold text-indigo-600'>404</p>
			<h1 className='mt-4 text-2xl font-semibold tracking-tight text-slate-900'>
				Страница не найдена
			</h1>
			<p className='mt-2 text-slate-600'>
				Такой страницы нет или она была удалена :(
			</p>
			<Link
				to='/products'
				className='mt-6 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2'
			>
				К товарам
			</Link>
		</div>
	)
}

export default NotFoundPage
