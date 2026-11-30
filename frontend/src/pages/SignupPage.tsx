import { Link, useNavigate } from '@tanstack/react-router'
import { useState, type FormEvent } from 'react'
import axios from 'axios'
import { signup } from '../api/auth'

function SignupPage() {
	const navigate = useNavigate()
	const [name, setName] = useState('')
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [confirmPassword, setConfirmPassword] = useState('')
	const [error, setError] = useState<string | null>(null)
	const [isSubmitting, setIsSubmitting] = useState(false)

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault()
		setError(null)

		if (password !== confirmPassword) {
			setError('Пароли не совпадают')
			return
		}

		setIsSubmitting(true)
		try {
			await signup(name, email, password)
			await navigate({ to: '/products' })
		} catch (error) {
			setError(
				axios.isAxiosError(error)
					? (error.response?.data?.message ?? 'Не удалось зарегистрироваться')
					: 'Не удалось зарегистрироваться'
			)
		} finally {
			setIsSubmitting(false)
		}
	}

	return (
		<div className='flex flex-1 items-center justify-center'>
			<div className='w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8'>
				<h1 className='text-center text-2xl font-semibold tracking-tight text-slate-900'>
					Регистрация
				</h1>

				<form className='mt-6 space-y-4' onSubmit={handleSubmit}>
					<input
						type='text'
						placeholder='Имя'
						value={name}
						onChange={event => setName(event.target.value)}
						autoComplete='name'
						required
						className='block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20'
					/>
					<input
						type='email'
						placeholder='Почта'
						value={email}
						onChange={event => setEmail(event.target.value)}
						autoComplete='email'
						required
						className='block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20'
					/>
					<input
						type='password'
						placeholder='Пароль'
						value={password}
						onChange={event => setPassword(event.target.value)}
						autoComplete='new-password'
						required
						className='block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20'
					/>
					<input
						type='password'
						placeholder='Повторите пароль'
						value={confirmPassword}
						onChange={event => setConfirmPassword(event.target.value)}
						autoComplete='new-password'
						required
						className='block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20'
					/>
					{error && <p className='text-sm text-red-600'>{error}</p>}
					<button
						type='submit'
						disabled={isSubmitting}
						className='w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50'
					>
						{isSubmitting ? 'Создаем...' : 'Зарегистрироваться'}
					</button>
				</form>

				<p className='mt-6 text-center text-sm text-slate-600'>
					Есть аккаунт?{' '}
					<Link
						to='/login'
						className='font-medium text-indigo-600 transition hover:text-indigo-700 hover:underline'
					>
						Войти
					</Link>
				</p>
			</div>
		</div>
	)
}

export default SignupPage
