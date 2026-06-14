export const dynamic = 'force-dynamic';

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { getPrisma } from '@/lib/prisma';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const prisma = getPrisma();
  const farmer = await prisma.farmer.findUnique({
    where: { id: parseInt((session.user as any).id) },
    select: {
      id: true, fullName: true, email: true,
      phone: true, province: true, city: true, createdAt: true,
      settings: { select: { languageId: true, voiceEnabled: true, theme: true } },
      _count: { select: { voiceQueries: true } },
    },
  });

  if (!farmer) return NextResponse.json({ error: 'Farmer not found' }, { status: 404 });
  return NextResponse.json(farmer);
}

export async function PATCH(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json();
  const { phone, city, province, voiceEnabled, theme } = body;

  const prisma = getPrisma();
  await prisma.farmer.update({
    where: { id: parseInt((session.user as any).id) },
    data: {
      ...(phone !== undefined && { phone }),
      ...(city !== undefined && { city }),
      ...(province !== undefined && { province }),
    },
  });

  if (voiceEnabled !== undefined || theme !== undefined) {
    await prisma.userSettings.upsert({
      where: { farmerId: parseInt((session.user as any).id) },
      update: {
        ...(voiceEnabled !== undefined && { voiceEnabled }),
        ...(theme !== undefined && { theme }),
      },
      create: {
        farmerId: parseInt((session.user as any).id),
        languageId: 1,
        voiceEnabled: voiceEnabled ?? true,
        theme: theme ?? 'light',
      },
    });
  }

  return NextResponse.json({ success: true });
}
