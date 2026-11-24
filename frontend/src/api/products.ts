import { api } from './index'
import type { Product, ProductDetails } from '../types/product'

type DummyProduct = ProductDetails

type DummyProductsResponse = {
	products: DummyProduct[]
	total: number
	skip: number
	limit: number
}

const toProduct = (p: DummyProduct): Product => ({
	id: p.id,
	title: p.title,
	price: p.price,
	category: p.category,
	thumbnail: p.thumbnail
})

export async function getProducts(): Promise<Product[]> {
	const { data } = await api.get<DummyProductsResponse>('/products', {
		params: { limit: 0 } // все товары
	})
	return data.products.map(toProduct)
}

export async function getProduct(id: number): Promise<ProductDetails> {
	const { data } = await api.get<DummyProduct>(`/products/${id}`)
	return data
}
