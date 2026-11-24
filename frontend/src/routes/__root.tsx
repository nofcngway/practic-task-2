import { createRootRoute, Outlet } from '@tanstack/react-router'
import Header from '../components/Header'
import Footer from '../components/Footer'
import NotFoundPage from '../pages/NotFoundPage'

export const Route = createRootRoute({
	component: () => (
		<div className='flex min-h-screen flex-col bg-slate-50 font-sans text-slate-900 antialiased'>
			<Header />

			<main className='mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-8 sm:px-6 md:py-12'>
				<Outlet />
			</main>

			<Footer />
		</div>
	),
	notFoundComponent: NotFoundPage
})
