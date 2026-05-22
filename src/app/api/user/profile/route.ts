import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { getToken } from 'next-auth/jwt';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { db } from '@/lib/db';

/**
 * Get the authenticated user's email from the session.
 * Tries getServerSession first, then falls back to getToken (JWT).
 * This handles cases where getServerSession fails in App Router Route Handlers.
 */
async function getAuthenticatedEmail(req: NextRequest): Promise<string | null> {
  // Method 1: Try getServerSession (standard approach)
  try {
    const session = await getServerSession(authOptions);
    if (session?.user?.email) {
      return session.user.email;
    }
  } catch {
    // getServerSession failed, try fallback
  }

  // Method 2: Try getToken from JWT (reads directly from cookies)
  try {
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
    if (token?.email) {
      return token.email as string;
    }
  } catch {
    // getToken also failed
  }

  return null;
}

export async function PUT(req: NextRequest) {
  try {
    const email = await getAuthenticatedEmail(req);

    if (!email) {
      return NextResponse.json({ error: 'Tidak terautentikasi' }, { status: 401 });
    }

    const body = await req.json();
    const { name } = body;

    if (!name || !name.trim()) {
      return NextResponse.json({ error: 'Nama tidak boleh kosong' }, { status: 400 });
    }

    const updatedUser = await db.user.update({
      where: { email },
      data: { name: name.trim() },
    });

    return NextResponse.json({
      id: updatedUser.id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
      createdAt: updatedUser.createdAt,
    });
  } catch (error) {
    console.error('Profile update error:', error);
    return NextResponse.json({ error: 'Gagal memperbarui profil' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const email = await getAuthenticatedEmail(req);

    if (!email) {
      return NextResponse.json({ error: 'Tidak terautentikasi' }, { status: 401 });
    }

    const user = await db.user.findUnique({
      where: { email },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        image: true,
        createdAt: true,
      },
    });

    if (!user) {
      return NextResponse.json({ error: 'User tidak ditemukan' }, { status: 404 });
    }

    return NextResponse.json(user);
  } catch (error) {
    console.error('Profile fetch error:', error);
    return NextResponse.json({ error: 'Gagal mengambil profil' }, { status: 500 });
  }
}
