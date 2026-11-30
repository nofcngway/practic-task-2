import { redirect } from '@tanstack/react-router'
import { restoreSession } from '../api/auth'

export async function requireAuth() {
	if (!(await restoreSession())) {
		throw redirect({ to: '/login', replace: true })
	}
}

export async function redirectAuthenticatedUser() {
	if (await restoreSession()) {
		throw redirect({ to: '/products', replace: true })
	}
}
