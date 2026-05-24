import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

const SEED_PRODUCTS = [
  {
    id: '1',
    name: 'Orange Fresh',
    slug: 'orange-fresh',
    description:
      'Nikmati kesegaran jeruk asli dalam setiap tegukan! Orange Fresh dibuat dari 100% sari buah jeruk pilihan, rendah gula, dan tanpa pengawet. Sumber vitamin C alami untuk menjaga daya tahan tubuh Anda sepanjang hari.',
    price: 15000,
    image: '/products/orange-fresh.png',
    flavor: 'Jeruk',
    color: '#FF8C00',
    colorFrom: '#FF9A3C',
    colorTo: '#FFD93D',
    badge: 'Best Seller',
    stock: 100,
    rating: 4.8,
    reviews: 328,
    volume: '250ml',
  },
  {
    id: '2',
    name: 'Strawberry Blast',
    slug: 'strawberry-blast',
    description:
      'Ledakan rasa stroberi segar yang memanjakan lidah! Strawberry Blast menghadirkan 100% sari buah stroberi asli dengan kemanisan alami. Rendah gula dan kaya antioksidan, sempurna untuk gaya hidup sehat Anda.',
    price: 15000,
    image: '/products/strawberry-blast.png',
    flavor: 'Stroberi',
    color: '#E91E63',
    colorFrom: '#FF4D6D',
    colorTo: '#FF8FA3',
    badge: 'Popular',
    stock: 100,
    rating: 4.6,
    reviews: 256,
    volume: '250ml',
  },
  {
    id: '3',
    name: 'Mango Boost',
    slug: 'mango-boost',
    description:
      'Dorongan energi tropis dari mangga pilihan! Mango Boost dibuat dari 100% sari buah mangga asli yang kaya akan vitamin A dan C. Rendah gula, tanpa pengawet, dan menyegarkan dalam setiap tegukan.',
    price: 15000,
    image: '/products/mango-boost.png',
    flavor: 'Mangga',
    color: '#FFC107',
    colorFrom: '#F59E0B',
    colorTo: '#FCD34D',
    badge: 'New',
    stock: 100,
    rating: 4.7,
    reviews: 142,
    volume: '250ml',
  },
]

export async function POST() {
  try {
    const results: any[] = []

    // Delete existing products to reset IDs cleanly
    await db.product.deleteMany({})

    for (const product of SEED_PRODUCTS) {
      const result = await db.product.create({
        data: product,
      })
      results.push(result)
    }

    return NextResponse.json(
      { message: 'Database seeded successfully', products: results },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error seeding database:', error)
    return NextResponse.json(
      { error: 'Failed to seed database' },
      { status: 500 }
    )
  }
}
