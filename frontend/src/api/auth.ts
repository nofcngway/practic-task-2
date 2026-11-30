import { api, setAccessToken } from './index'

type AuthResponse = { accessToken: string }
export type AuthUser = { id: string; name: string; email: string }

let currentUser: AuthUser | null = null
const subscribers = new Set<() => void>()

function setCurrentUser(user: AuthUser | null) {
	currentUser = user
	subscribers.forEach(subscriber => subscriber())
}

export function getCurrentUser() {
	return currentUser
}

export function subscribeToAuth(callback: () => void) {
	subscribers.add(callback)
	return () => subscribers.delete(callback)
}

async function loadProfile() {
	const { data } = await api.get<AuthUser>('/auth/me')
	setCurrentUser(data)
}

export async function login(email: string, password: string) {
	const { data } = await api.post<AuthResponse>('/auth/login', { email, password })
	setAccessToken(data.accessToken)
	await loadProfile()
}

export async function signup(name: string, email: string, password: string) {
	const { data } = await api.post<AuthResponse>('/auth/signup', { name, email, password })
	setAccessToken(data.accessToken)
	await loadProfile()
}

export async function restoreSession(): Promise<boolean> {
	try {
		const { data } = await api.post<AuthResponse>('/auth/refresh')
		setAccessToken(data.accessToken)
		await loadProfile()
		return true
	} catch {
		setAccessToken(null)
		setCurrentUser(null)
		return false
	}
}

export async function logout() {
	try {
		await api.post('/auth/logout')
	} finally {
		setAccessToken(null)
		setCurrentUser(null)
	}
}
