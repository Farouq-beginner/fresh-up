import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const sessionId = request.nextUrl.searchParams.get('sessionId')
    if (!sessionId) {
      return NextResponse.json(
        { error: 'sessionId diperlukan' },
        { status: 400 }
      )
    }
    const cartItems = await db.cartItem.findMany({
      where: { sessionId },
      include: { product: true },
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(cartItems)
  } catch (error) {
    console.error('Cart GET error:', error)
    return NextResponse.json([])
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { sessionId, productId, quantity = 1 } = body

    if (!sessionId || !productId) {
      return NextResponse.json(
        { error: 'sessionId dan productId diperlukan' },
        { status: 400 }
      )
    }

    // Check if item already exists
    const existing = await db.cartItem.findFirst({
      where: { sessionId, productId },
    })

    if (existing) {
      const updated = await db.cartItem.update({
        where: { id: existing.id },
        data: { quantity: existing.quantity + quantity },
        include: { product: true },
      })
      return NextResponse.json(updated)
    }

    const cartItem = await db.cartItem.create({
      data: { sessionId, productId, quantity },
      include: { product: true },
    })
    return NextResponse.json(cartItem, { status: 201 })
  } catch (error) {
    console.error('Cart POST error:', error)
    return NextResponse.json(
      { error: 'Gagal menambah ke keranjang' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const sessionId = request.nextUrl.searchParams.get('sessionId')
    if (!sessionId) {
      return NextResponse.json(
        { error: 'sessionId diperlukan' },
        { status: 400 }
      )
    }

    await db.cartItem.deleteMany({ where: { sessionId } })
    return NextResponse.json({ message: 'Keranjang dikosongkan' })
  } catch (error) {
    console.error('Cart DELETE error:', error)
    return NextResponse.json(
      { error: 'Gagal mengosongkan keranjang' },
      { status: 500 }
    )
  }
}
