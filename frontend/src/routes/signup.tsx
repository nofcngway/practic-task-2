import { createFileRoute } from '@tanstack/react-router'
import SignupPage from '../pages/SignupPage'
import { redirectAuthenticatedUser } from './-auth-guard'

export const Route = createFileRoute('/signup')({
	beforeLoad: redirectAuthenticatedUser,
	component: SignupPage,
})
