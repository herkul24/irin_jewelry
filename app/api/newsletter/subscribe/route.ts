
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../../lib/db';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const { email, firstName, lastName } = await req.json();

    if (!email) {
      return NextResponse.json(
        { error: 'E-Mail-Adresse ist erforderlich' },
        { status: 400 }
      );
    }

    // Check if email already exists
    const existingSubscriber = await prisma.newsletter.findUnique({
      where: { email },
    });

    if (existingSubscriber) {
      if (existingSubscriber.isActive) {
        return NextResponse.json(
          { error: 'Diese E-Mail-Adresse ist bereits für den Newsletter angemeldet' },
          { status: 400 }
        );
      } else {
        // Reactivate existing subscriber
        await prisma.newsletter.update({
          where: { email },
          data: {
            isActive: true,
            firstName: firstName || existingSubscriber.firstName,
            lastName: lastName || existingSubscriber.lastName,
          },
        });
        
        return NextResponse.json({
          message: 'Newsletter-Anmeldung erfolgreich reaktiviert!',
        });
      }
    }

    // Create new subscriber
    await prisma.newsletter.create({
      data: {
        email,
        firstName,
        lastName,
      },
    });

    return NextResponse.json({
      message: 'Erfolgreich für den Newsletter angemeldet!',
    });
  } catch (error) {
    console.error('Newsletter subscription error:', error);
    return NextResponse.json(
      { error: 'Ein Fehler ist aufgetreten' },
      { status: 500 }
    );
  }
}
