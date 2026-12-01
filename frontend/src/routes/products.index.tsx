import { createFileRoute } from '@tanstack/react-router'
import MainPage from '../pages/MainPage'
import { requireAuth } from './-auth-guard'

export const Route = createFileRoute('/products/')({
	beforeLoad: requireAuth,
	component: MainPage,
})
