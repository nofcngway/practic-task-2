import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../dist/generated/prisma/client.js';

const response = await fetch('https://dummyjson.com/products?limit=0');
if (!response.ok) {
  throw new Error(`DummyJSON returned ${response.status}`);
}

const { products } = await response.json();
const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DB_URL }),
});

try {
  for (const product of products) {
    const data = {
      title: product.title,
      description: product.description,
      category: product.category,
      price: product.price,
      discountPercentage: product.discountPercentage,
      rating: product.rating,
      stock: product.stock,
      brand: product.brand ?? null,
      sku: product.sku,
      warrantyInformation: product.warrantyInformation ?? null,
      shippingInformation: product.shippingInformation ?? null,
      availabilityStatus: product.availabilityStatus ?? null,
      returnPolicy: product.returnPolicy ?? null,
      thumbnail: product.thumbnail,
      images: product.images,
      reviews: product.reviews ?? [],
    };

    await prisma.product.upsert({ where: { id: product.id }, create: { id: product.id, ...data }, update: data });
  }

  console.log(`Seeded ${products.length} products from DummyJSON.`);
} finally {
  await prisma.$disconnect();
}
