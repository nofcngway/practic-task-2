import { createFileRoute } from '@tanstack/react-router'
import ProductPage from '../pages/ProductPage'
import { requireAuth } from './-auth-guard'

export const Route = createFileRoute('/products/$id')({
	beforeLoad: requireAuth,
	component: ProductPage,
})
