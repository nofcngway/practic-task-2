export type Product = {
	id: number
	title: string
	price: number
	category: string
	thumbnail: string
}

export type Review = {
	rating: number
	comment: string
	date: string
	reviewerName: string
	reviewerEmail: string
}

export type ProductDetails = Product & {
	description: string
	images: string[]
	rating: number
	discountPercentage: number
	stock: number
	availabilityStatus: string
	brand?: string
	sku: string
	warrantyInformation: string
	shippingInformation: string
	returnPolicy: string
	reviews: Review[]
}
