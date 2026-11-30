import { Link, useNavigate } from '@tanstack/react-router'
import { useState, useSyncExternalStore } from 'react'
import { getCurrentUser, logout, subscribeToAuth } from '../api/auth'

function Header() {
	const navigate = useNavigate()
	const user = useSyncExternalStore(subscribeToAuth, getCurrentUser, getCurrentUser)
	const [isMenuOpen, setIsMenuOpen] = useState(false)

	async function handleLogout() {
		setIsMenuOpen(false)
		await logout()
		await navigate({ to: '/login' })
	}

	return (
		<header className='sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur'>
			<nav className='mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6'>
				<Link
					to='/products'
					className='rounded-lg text-lg font-semibold tracking-tight text-slate-900 transition hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500'
				>
					Магазин
				</Link>

				<div className='flex items-center gap-2'>
					<Link
						to='/about'
						className='rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500'
					>
						О нас
					</Link>

					{user && (
						<div className='relative'>
							<button
								type='button'
								onClick={() => setIsMenuOpen(isOpen => !isOpen)}
								aria-expanded={isMenuOpen}
								aria-haspopup='menu'
								className='rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500'
							>
								{user.name}
							</button>

							{isMenuOpen && (
								<div
									role='menu'
									className='absolute right-0 top-full z-50 mt-2 w-40 overflow-hidden rounded-lg border border-slate-200 bg-white py-1 shadow-lg'
								>
									<button
										type='button'
										onClick={handleLogout}
										className='w-full px-4 py-2 text-left text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-red-600'
									>
										Выйти
									</button>
								</div>
							)}
						</div>
					)}
				</div>
			</nav>
		</header>
	)
}

export default Header
