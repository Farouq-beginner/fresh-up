import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// PATCH /api/promos/[id] — Update promo
export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();

    const existing = await db.promo.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: 'Promo tidak ditemukan' }, { status: 404 });
    }

    const updateData: Record<string, unknown> = {};
    const allowedFields = ['code', 'title', 'description', 'type', 'discount', 'minPurchase', 'maxUses', 'isActive', 'terms', 'emoji', 'gradient'];
    
    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        updateData[field] = body[field];
      }
    }

    if (body.startDate !== undefined) {
      updateData.startDate = body.startDate ? new Date(body.startDate) : null;
    }
    if (body.endDate !== undefined) {
      updateData.endDate = body.endDate ? new Date(body.endDate) : null;
    }

    const promo = await db.promo.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json(promo);
  } catch (error) {
    console.error('Update promo error:', error);
    return NextResponse.json({ error: 'Gagal mengupdate promo' }, { status: 500 });
  }
}

// DELETE /api/promos/[id] — Delete promo
export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;

    const existing = await db.promo.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: 'Promo tidak ditemukan' }, { status: 404 });
    }

    await db.promo.delete({ where: { id } });

    return NextResponse.json({ message: 'Promo berhasil dihapus' });
  } catch (error) {
    console.error('Delete promo error:', error);
    return NextResponse.json({ error: 'Gagal menghapus promo' }, { status: 500 });
  }
}
