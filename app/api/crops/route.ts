export const dynamic = 'force-dynamic';

import { NextRequest, NextResponse } from 'next/server';
import { getPrisma } from '@/lib/prisma';

export async function GET(req: NextRequest) {
  try {
    const prisma = getPrisma();
    const { searchParams } = new URL(req.url);
    const search = searchParams.get('search') || '';

    const crops = await prisma.crop.findMany({
      where: search
        ? {
            OR: [
              { nameEn: { contains: search, mode: 'insensitive' } },
              { nameUr: { contains: search } },
              { scientificName: { contains: search, mode: 'insensitive' } },
            ],
          }
        : undefined,
      include: {
        fertilizers: true,
        diseases: true,
        marketRates: {
          orderBy: { rateDate: 'desc' },
          take: 3,
        },
      },
      orderBy: { id: 'asc' },
    });

    const serialized = crops.map((c: typeof crops[0]) => ({
      ...c,
      marketRates: c.marketRates.map((r: typeof c.marketRates[0]) => ({
        ...r,
        pricePerMaund: Number(r.pricePerMaund),
        rateDate: r.rateDate.toISOString().split('T')[0],
      })),
    }));

    return NextResponse.json(serialized, {
      headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' },
    });
  } catch (error) {
    console.error('Crops API error:', error);
    return NextResponse.json({ error: 'Failed to fetch crops.' }, { status: 500 });
  }
}
