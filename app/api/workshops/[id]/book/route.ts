
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../../../../lib/auth';
import { prisma } from '../../../../../lib/db';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Bitte melden Sie sich an, um einen Workshop zu buchen' },
        { status: 401 }
      );
    }

    const { sessionId, notes } = await req.json();
    const workshopId = params.id;

    if (!sessionId) {
      return NextResponse.json(
        { error: 'Session-ID ist erforderlich' },
        { status: 400 }
      );
    }

    // Check if session exists and has available spots
    const session_data = await prisma.workshopSession.findUnique({
      where: { id: sessionId },
      include: {
        bookings: { where: { status: 'confirmed' } },
        workshop: true,
      },
    });

    if (!session_data || session_data.workshopId !== workshopId) {
      return NextResponse.json(
        { error: 'Workshop-Session nicht gefunden' },
        { status: 404 }
      );
    }

    if (session_data.bookings.length >= session_data.availableSpots) {
      return NextResponse.json(
        { error: 'Diese Session ist bereits ausgebucht' },
        { status: 400 }
      );
    }

    // Check if user already booked this session
    const existingBooking = await prisma.workshopBooking.findUnique({
      where: {
        userId_sessionId: {
          userId: session.user.id,
          sessionId,
        },
      },
    });

    if (existingBooking) {
      return NextResponse.json(
        { error: 'Sie haben diese Session bereits gebucht' },
        { status: 400 }
      );
    }

    // Create booking
    const booking = await prisma.workshopBooking.create({
      data: {
        userId: session.user.id,
        sessionId,
        notes,
      },
      include: {
        session: {
          include: { workshop: true },
        },
      },
    });

    return NextResponse.json({
      message: 'Workshop erfolgreich gebucht!',
      booking,
    });
  } catch (error) {
    console.error('Workshop booking error:', error);
    return NextResponse.json(
      { error: 'Ein Fehler ist aufgetreten' },
      { status: 500 }
    );
  }
}
