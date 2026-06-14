export const dynamic = 'force-dynamic';
import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { getPrisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fullName, email, password, phone, province, city } = body;

    if (!fullName || !email || !password) {
      return NextResponse.json(
        { error: 'Full name, email, and password are required.' },
        { status: 400 }
      );
    }

    const prisma = getPrisma();
    const existing = await prisma.farmer.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: 'Email already registered. / یہ ای میل پہلے سے رجسٹرڈ ہے۔' },
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const farmer = await prisma.farmer.create({
      data: {
        fullName,
        email,
        password: hashedPassword,
        phone: phone || null,
        province: province || 'Punjab',
        city: city || null,
        settings: {
          create: {
            languageId: 1,
            voiceEnabled: true,
            theme: 'light',
          },
        },
      },
    });

    return NextResponse.json(
      { message: 'Registration successful!', farmerId: farmer.id },
      { status: 201 }
    );
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Database error. Please try again.' },
      { status: 500 }
    );
  }
}
