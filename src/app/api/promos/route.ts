import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/promos — List all promos
export async function GET() {
  try {
    const promos = await db.promo.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(promos);
  } catch (error) {
    console.error('Get promos error:', error);
    return NextResponse.json({ error: 'Gagal mengambil data promo' }, { status: 500 });
  }
}

// POST /api/promos — Create new promo
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { code, title, description, type, discount, minPurchase, maxUses, isActive, startDate, endDate, terms, emoji, gradient } = body;

    if (!code || !title || !type) {
      return NextResponse.json({ error: 'Code, title, dan type wajib diisi' }, { status: 400 });
    }

    const existing = await db.promo.findUnique({ where: { code: code.toUpperCase() } });
    if (existing) {
      return NextResponse.json({ error: 'Kode promo sudah digunakan' }, { status: 400 });
    }

    const promo = await db.promo.create({
      data: {
        code: code.toUpperCase(),
        title,
        description: description || '',
        type,
        discount: discount || 0,
        minPurchase: minPurchase || 0,
        maxUses: maxUses || 0,
        isActive: isActive !== false,
        startDate: startDate ? new Date(startDate) : null,
        endDate: endDate ? new Date(endDate) : null,
        terms: terms || '[]',
        emoji: emoji || '🎉',
        gradient: gradient || 'from-green-500 to-emerald-600',
      },
    });

    return NextResponse.json(promo, { status: 201 });
  } catch (error) {
    console.error('Create promo error:', error);
    return NextResponse.json({ error: 'Gagal membuat promo' }, { status: 500 });
  }
}
