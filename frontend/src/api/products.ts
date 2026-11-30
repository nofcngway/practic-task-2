import { api } from './index'
import type { Product, ProductDetails } from '../types/product'

export async function getProducts(): Promise<Product[]> {
	const { data } = await api.get<Product[]>('/products')
	return data
}

export async function getProduct(id: number): Promise<ProductDetails> {
	const { data } = await api.get<ProductDetails>(`/products/${id}`)
	return data
}
