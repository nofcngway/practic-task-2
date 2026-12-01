import { createFileRoute } from '@tanstack/react-router'
import AboutPage from '../pages/AboutPage'
import { requireAuth } from './-auth-guard'

export const Route = createFileRoute('/about')({
	beforeLoad: requireAuth,
	component: AboutPage,
})
