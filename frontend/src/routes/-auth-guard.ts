import { redirect } from '@tanstack/react-router'
import { hasSession, restoreSession } from '../api/auth'

export async function requireAuth() {
	if (hasSession()) {
		return
	}

	if (!(await restoreSession())) {
		throw redirect({ to: '/login', replace: true })
	}
}

export async function redirectAuthenticatedUser() {
	if (hasSession()) {
		throw redirect({ to: '/products', replace: true })
	}

	if (await restoreSession()) {
		throw redirect({ to: '/products', replace: true })
	}
}
