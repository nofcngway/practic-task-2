import { Outlet, useRouterState } from '@tanstack/react-router'
import Header from './Header'
import Footer from './Footer'

function RootLayout() {
	const pathname = useRouterState({ select: state => state.location.pathname })
	const isAuthPage = pathname === '/login' || pathname === '/signup'

	return (
		<div className='flex min-h-screen flex-col bg-slate-50 font-sans text-slate-900 antialiased'>
			{!isAuthPage && <Header />}

			<main
				className={
					isAuthPage
						? 'flex w-full flex-1 flex-col px-4 py-8 sm:px-6'
						: 'mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-8 sm:px-6 md:py-12'
				}
			>
				<Outlet />
			</main>

			{!isAuthPage && <Footer />}
		</div>
	)
}

export default RootLayout
