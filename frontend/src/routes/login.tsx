import { createFileRoute } from '@tanstack/react-router'
import LoginPage from '../pages/LoginPage'
import { redirectAuthenticatedUser } from './-auth-guard'

export const Route = createFileRoute('/login')({
	beforeLoad: redirectAuthenticatedUser,
	component: LoginPage,
})
