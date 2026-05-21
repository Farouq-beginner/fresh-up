import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { db } from '@/lib/db';

export async function POST() {
  try {
    // Create default admin account
    const adminExists = await db.user.findUnique({ where: { email: 'admin@freshup.id' } });
    if (!adminExists) {
      const hashedAdminPassword = await bcrypt.hash('admin123', 12);
      await db.user.create({
        data: {
          name: 'Admin FreshUp',
          email: 'admin@freshup.id',
          password: hashedAdminPassword,
          role: 'ADMIN',
        },
      });
    }

    // Create default user account
    const userExists = await db.user.findUnique({ where: { email: 'user@freshup.id' } });
    if (!userExists) {
      const hashedUserPassword = await bcrypt.hash('user123', 12);
      await db.user.create({
        data: {
          name: 'Pembeli FreshUp',
          email: 'user@freshup.id',
          password: hashedUserPassword,
          role: 'USER',
        },
      });
    }

    // Seed default promos
    const promos = [
      {
        code: 'FRESHUP-B2G1',
        title: 'Beli 2 Gratis 1',
        description: 'Beli 2 botol FreshUp gratis 1 botol pilihan Anda',
        type: 'b2g1',
        discount: 0,
        minPurchase: 2,
        terms: JSON.stringify([
          'Minimal pembelian 2 botol',
          'Berlaku untuk semua varian',
          'Tidak dapat digabung dengan promo lain',
        ]),
        emoji: '🎉',
        gradient: 'from-orange-500 via-amber-500 to-yellow-500',
      },
      {
        code: 'FRESHUP-HEMAT20',
        title: 'Diskon 20% Paket Hemat',
        description: 'Beli paket 6 botol dan hemat 20%',
        type: 'percent',
        discount: 20,
        minPurchase: 6,
        terms: JSON.stringify([
          'Minimal pembelian 6 botol',
          'Berlaku untuk semua varian',
          'Tidak dapat digabung dengan promo lain',
        ]),
        emoji: '💰',
        gradient: 'from-emerald-500 via-green-500 to-teal-600',
      },
      {
        code: 'FRESHUP-FLASH',
        title: 'Flash Sale 15%',
        description: 'Harga spesial untuk semua varian',
        type: 'percent',
        discount: 15,
        minPurchase: 0,
        terms: JSON.stringify([
          'Berlaku jam 12:00 - 13:00 WIB',
          'Berlaku untuk semua varian',
          'Tidak dapat digabung dengan promo lain',
        ]),
        emoji: '⏰',
        gradient: 'from-pink-500 via-rose-500 to-red-500',
      },
    ];

    for (const promo of promos) {
      const exists = await db.promo.findUnique({ where: { code: promo.code } });
      if (!exists) {
        await db.promo.create({ data: promo });
      }
    }

    return NextResponse.json({
      message: 'Auth seed berhasil!',
      accounts: [
        { email: 'admin@freshup.id', password: 'admin123', role: 'ADMIN' },
        { email: 'user@freshup.id', password: 'user123', role: 'USER' },
      ],
    });
  } catch (error) {
    console.error('Auth seed error:', error);
    return NextResponse.json({ error: 'Gagal seeding auth data' }, { status: 500 });
  }
}
