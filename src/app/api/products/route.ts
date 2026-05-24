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

async function ensureProductsSeeded() {
  const count = await db.product.count()
  if (count === 0) {
    for (const product of SEED_PRODUCTS) {
      await db.product.create({ data: product })
    }
  }
}

export async function GET() {
  try {
    await ensureProductsSeeded()
    const products = await db.product.findMany({
      orderBy: { createdAt: 'asc' },
    })
    return NextResponse.json(products)
  } catch (error) {
    console.error('Error fetching products:', error)
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    )
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const {
      name,
      slug,
      description,
      price,
      image,
      flavor,
      color,
      colorFrom,
      colorTo,
      badge,
      stock,
      volume,
    } = body

    if (!name || !slug || !price || !flavor) {
      return NextResponse.json(
        { error: 'Nama, Slug, Harga, dan Rasa wajib diisi' },
        { status: 400 }
      )
    }

    const existing = await db.product.findUnique({ where: { slug } })
    if (existing) {
      return NextResponse.json(
        { error: 'Slug sudah digunakan oleh produk lain' },
        { status: 400 }
      )
    }

    const product = await db.product.create({
      data: {
        name,
        slug,
        description: description || '',
        price: Number(price),
        image: image || '/products/orange-fresh.png',
        flavor,
        color: color || '#FF8C00',
        colorFrom: colorFrom || '#FF9A3C',
        colorTo: colorTo || '#FFD93D',
        badge: badge || null,
        stock: stock !== undefined ? Number(stock) : 100,
        volume: volume || '250ml',
        rating: 4.8,
        reviews: 0,
      },
    })

    return NextResponse.json(product, { status: 201 })
  } catch (error) {
    console.error('Error creating product:', error)
    return NextResponse.json(
      { error: 'Gagal membuat produk baru' },
      { status: 500 }
    )
  }
}
