import { Link, useNavigate } from '@tanstack/react-router'
import { useState, type FormEvent } from 'react'
import axios from 'axios'
import { signup } from '../api/auth'
import { signupSchema, type SignupFieldErrors } from '../schemas/auth'

function SignupPage() {
	const navigate = useNavigate()
	const [name, setName] = useState('')
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [confirmPassword, setConfirmPassword] = useState('')
	const [error, setError] = useState<string | null>(null)
	const [fieldErrors, setFieldErrors] = useState<SignupFieldErrors>({})
	const [isSubmitting, setIsSubmitting] = useState(false)

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault()
		setError(null)

		const validation = signupSchema.safeParse({
			name,
			email,
			password,
			confirmPassword,
		})
		if (!validation.success) {
			const errors = validation.error.flatten().fieldErrors
			setFieldErrors({
				name: errors.name?.[0],
				email: errors.email?.[0],
				password: errors.password?.[0],
				confirmPassword: errors.confirmPassword?.[0],
			})
			return
		}

		setFieldErrors({})
		setIsSubmitting(true)
		try {
			await signup(
				validation.data.name,
				validation.data.email,
				validation.data.password,
			)
			await navigate({ to: '/products' })
		} catch (error) {
			setError(
				axios.isAxiosError(error)
					? (error.response?.data?.message ?? 'Не удалось зарегистрироваться')
					: 'Не удалось зарегистрироваться',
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

				<form className='mt-6 space-y-4' onSubmit={handleSubmit} noValidate>
					<input
						type='text'
						placeholder='Имя'
						value={name}
						onChange={event => {
							setName(event.target.value)
							setFieldErrors(errors => ({ ...errors, name: undefined }))
						}}
						autoComplete='name'
						className={`block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:outline-none focus:ring-2 ${fieldErrors.name ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/20'}`}
					/>
					{fieldErrors.name && (
						<p className='text-sm text-red-600'>{fieldErrors.name}</p>
					)}
					<input
						type='email'
						placeholder='Почта'
						value={email}
						onChange={event => {
							setEmail(event.target.value)
							setFieldErrors(errors => ({ ...errors, email: undefined }))
						}}
						autoComplete='email'
						className={`block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:outline-none focus:ring-2 ${fieldErrors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/20'}`}
					/>
					{fieldErrors.email && (
						<p className='text-sm text-red-600'>{fieldErrors.email}</p>
					)}
					<input
						type='password'
						placeholder='Пароль'
						value={password}
						onChange={event => {
							setPassword(event.target.value)
							setFieldErrors(errors => ({ ...errors, password: undefined }))
						}}
						autoComplete='new-password'
						className={`block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:outline-none focus:ring-2 ${fieldErrors.password ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/20'}`}
					/>
					{fieldErrors.password && (
						<p className='text-sm text-red-600'>{fieldErrors.password}</p>
					)}
					<input
						type='password'
						placeholder='Повторите пароль'
						value={confirmPassword}
						onChange={event => {
							setConfirmPassword(event.target.value)
							setFieldErrors(errors => ({
								...errors,
								confirmPassword: undefined,
							}))
						}}
						autoComplete='new-password'
						className={`block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:outline-none focus:ring-2 ${fieldErrors.confirmPassword ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/20'}`}
					/>
					{fieldErrors.confirmPassword && (
						<p className='text-sm text-red-600'>
							{fieldErrors.confirmPassword}
						</p>
					)}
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
