import { z } from 'zod'

const email = z
	.string()
	.trim()
	.toLowerCase()
	.min(1, 'Введите почту')
	.email('Введите корректную почту')

const password = z
	.string()
	.min(6, 'Пароль должен содержать не менее 6 символов')
	.max(20, 'Пароль должен содержать не более 20 символов')

export const loginSchema = z.object({
	email,
	password: password,
})

export const signupSchema = z
	.object({
		name: z
			.string()
			.trim()
			.min(1, 'Введите имя')
			.max(20, 'Имя не должно превышать 20 символов'),
		email,
		password: password,
		confirmPassword: z.string().min(1, 'Повторите пароль'),
	})
	.refine(data => data.password === data.confirmPassword, {
		message: 'Пароли не совпадают',
		path: ['confirmPassword'],
	})

export type LoginFieldErrors = Partial<Record<'email' | 'password', string>>
export type SignupFieldErrors = Partial<
	Record<'name' | 'email' | 'password' | 'confirmPassword', string>
>
