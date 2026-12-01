import axios from 'axios'
import { api, setAccessToken } from './index'

type AuthResponse = { accessToken: string }
type AuthUser = { id: string; name: string; email: string }

declare module 'axios' {
	export interface AxiosRequestConfig {
		_retry?: boolean
		skipAuthRefresh?: boolean
	}
}

let currentUser: AuthUser | null = null
const subscribers = new Set<() => void>()
let refreshPromise: Promise<string> | null = null

function setCurrentUser(user: AuthUser | null) {
	currentUser = user
	subscribers.forEach(subscriber => subscriber())
}

function clearSession() {
	setAccessToken(null)
	setCurrentUser(null)
}

export function getCurrentUser() {
	return currentUser
}

export function subscribeToAuth(callback: () => void) {
	subscribers.add(callback)
	return () => subscribers.delete(callback)
}

export function hasSession() {
	return currentUser !== null
}

async function loadProfile() {
	const { data } = await api.get<AuthUser>('/auth/me')
	setCurrentUser(data)
}

async function refreshAccessToken(): Promise<string> {
	if (!refreshPromise) {
		refreshPromise = api
			.post<AuthResponse>('/auth/refresh', undefined, { skipAuthRefresh: true })
			.then(({ data }) => {
				setAccessToken(data.accessToken)
				return data.accessToken
			})
			.finally(() => {
				refreshPromise = null
			})
	}

	return refreshPromise
}

async function authenticate(request: Promise<{ data: AuthResponse }>) {
	const { data } = await request
	setAccessToken(data.accessToken)

	try {
		await loadProfile()
	} catch (error) {
		clearSession()
		throw error
	}
}

function isCredentialsRequest(url?: string) {
	return url === '/auth/login' || url === '/auth/signup'
}

api.interceptors.response.use(
	response => response,
	async error => {
		if (!axios.isAxiosError(error) || error.response?.status !== 401) {
			return Promise.reject(error)
		}

		const request = error.config
		if (
			!request ||
			request._retry ||
			request.skipAuthRefresh ||
			isCredentialsRequest(request.url)
		) {
			return Promise.reject(error)
		}

		request._retry = true

		try {
			await refreshAccessToken()
			return api.request(request)
		} catch (refreshError) {
			clearSession()
			window.location.assign('/login')
			return Promise.reject(refreshError)
		}
	},
)

export function login(email: string, password: string) {
	return authenticate(
		api.post<AuthResponse>('/auth/login', { email, password }),
	)
}

export function signup(name: string, email: string, password: string) {
	return authenticate(
		api.post<AuthResponse>('/auth/signup', { name, email, password }),
	)
}

export async function restoreSession(): Promise<boolean> {
	try {
		await refreshAccessToken()
		await loadProfile()
		return true
	} catch {
		clearSession()
		return false
	}
}

export async function logout() {
	try {
		await api.post('/auth/logout')
	} finally {
		clearSession()
	}
}
