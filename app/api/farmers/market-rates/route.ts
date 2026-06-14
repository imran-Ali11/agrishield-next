export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import { getPrisma } from '@/lib/prisma';

export async function GET() {
  try {
    const prisma = getPrisma();
    const rates = await prisma.marketRate.findMany({
      include: { crop: { select: { nameEn: true } } },
      orderBy: { rateDate: 'desc' },
    });

    const serialized = rates.map((r: typeof rates[0]) => ({
      id: r.id,
      cropName: r.crop.nameEn,
      marketCity: r.marketCity,
      pricePerMaund: Number(r.pricePerMaund),
      rateDate: r.rateDate.toISOString().split('T')[0],
    }));

    return NextResponse.json(serialized);
  } catch {
    return NextResponse.json({ error: 'Failed to fetch market rates' }, { status: 500 });
  }
}
