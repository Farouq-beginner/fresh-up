import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const { quantity } = body

    if (quantity !== undefined && quantity <= 0) {
      await db.cartItem.delete({ where: { id } })
      return NextResponse.json({ deleted: true })
    }

    const updated = await db.cartItem.update({
      where: { id },
      data: { quantity },
      include: { product: true },
    })
    return NextResponse.json(updated)
  } catch (error) {
    console.error('Cart PATCH error:', error)
    return NextResponse.json(
      { error: 'Gagal mengupdate keranjang' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    await db.cartItem.delete({ where: { id } })
    return NextResponse.json({ deleted: true })
  } catch (error) {
    console.error('Cart DELETE error:', error)
    return NextResponse.json(
      { error: 'Gagal menghapus item' },
      { status: 500 }
    )
  }
}
