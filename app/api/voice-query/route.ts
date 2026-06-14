export const dynamic = 'force-dynamic';

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { getPrisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const prisma = getPrisma();
    const { queryText, responseText, languageCode } = await req.json();

    const language = await prisma.language.findFirst({
      where: { code: languageCode === 'ur-PK' ? 'ur' : 'en' },
    });

    await prisma.voiceQuery.create({
      data: {
        farmerId: parseInt((session.user as any).id),
        languageId: language?.id ?? 1,
        queryText,
        responseText: responseText ?? null,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Voice query log error:', error);
    return NextResponse.json({ error: 'Failed to log query.' }, { status: 500 });
  }
}
