
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../lib/db';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const workshops = await prisma.workshop.findMany({
      where: { isActive: true },
      include: {
        sessions: {
          where: {
            isActive: true,
            startTime: { gte: new Date() },
          },
          orderBy: { startTime: 'asc' },
        },
      },
      orderBy: { createdAt: 'asc' },
    });

    return NextResponse.json({ workshops });
  } catch (error) {
    console.error('Workshops fetch error:', error);
    return NextResponse.json(
      { error: 'Ein Fehler ist aufgetreten' },
      { status: 500 }
    );
  }
}
