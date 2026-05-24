import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      sessionId,
      customerName,
      customerEmail,
      customerPhone,
      address,
      city,
      postalCode,
      paymentMethod = 'cod',
      items,
      total,
      shipping = 0,
    } = body

    if (!sessionId) {
      return NextResponse.json(
        { error: 'sessionId diperlukan' },
        { status: 400 }
      )
    }

    // If items are provided directly, use them; otherwise fetch from cart
    let orderItems = items
    let orderTotal = total

    if (!items || items.length === 0) {
      // Fetch from cart
      const cartItems = await db.cartItem.findMany({
        where: { sessionId },
        include: { product: true },
      })

      if (cartItems.length === 0) {
        return NextResponse.json(
          { error: 'Keranjang kosong' },
          { status: 400 }
        )
      }

      orderItems = cartItems.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
        price: item.product.price,
      }))
      orderTotal = cartItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      )
    }

    const order = await db.order.create({
      data: {
        sessionId,
        customerName: customerName || '',
        customerEmail: customerEmail || '',
        customerPhone: customerPhone || '',
        address: address || '',
        city: city || '',
        postalCode: postalCode || '',
        paymentMethod,
        total: orderTotal,
        shipping,
        status: 'pending',
        items: {
          create: orderItems.map(
            (item: { productId: string; quantity: number; price: number }) => ({
              productId: item.productId,
              quantity: item.quantity,
              price: item.price,
            })
          ),
        },
      },
      include: { items: { include: { product: true } } },
    })

    // Clear cart for this session
    await db.cartItem.deleteMany({ where: { sessionId } })

    return NextResponse.json({ order }, { status: 201 })
  } catch (error) {
    console.error('Checkout error:', error)
    return NextResponse.json(
      { error: 'Gagal membuat pesanan' },
      { status: 500 }
    )
  }
}
