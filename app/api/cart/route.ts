
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../../lib/auth';
import { prisma } from '../../../lib/db';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json({ items: [] });
    }

    const cartItems = await prisma.cartItem.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ items: cartItems });
  } catch (error) {
    console.error('Cart fetch error:', error);
    return NextResponse.json(
      { error: 'Ein Fehler ist aufgetreten' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Bitte melden Sie sich an' },
        { status: 401 }
      );
    }

    const { productId, quantity, size } = await req.json();

    if (!productId || !quantity) {
      return NextResponse.json(
        { error: 'Produkt-ID und Menge sind erforderlich' },
        { status: 400 }
      );
    }

    // Check if item already exists in cart
    const existingItem = await prisma.cartItem.findUnique({
      where: {
        userId_productId_size: {
          userId: session.user.id,
          productId,
          size: size || null,
        },
      },
    });

    if (existingItem) {
      // Update quantity
      const updatedItem = await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: existingItem.quantity + quantity },
      });
      
      return NextResponse.json({ item: updatedItem });
    } else {
      // Create new cart item
      const newItem = await prisma.cartItem.create({
        data: {
          userId: session.user.id,
          productId,
          quantity,
          size,
        },
      });
      
      return NextResponse.json({ item: newItem });
    }
  } catch (error) {
    console.error('Cart add error:', error);
    return NextResponse.json(
      { error: 'Ein Fehler ist aufgetreten' },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Bitte melden Sie sich an' },
        { status: 401 }
      );
    }

    const { productId, quantity, size } = await req.json();

    if (quantity <= 0) {
      // Remove item from cart
      await prisma.cartItem.deleteMany({
        where: {
          userId: session.user.id,
          productId,
          size: size || null,
        },
      });
      
      return NextResponse.json({ message: 'Artikel entfernt' });
    } else {
      // Update quantity
      const updatedItem = await prisma.cartItem.updateMany({
        where: {
          userId: session.user.id,
          productId,
          size: size || null,
        },
        data: { quantity },
      });
      
      return NextResponse.json({ message: 'Menge aktualisiert' });
    }
  } catch (error) {
    console.error('Cart update error:', error);
    return NextResponse.json(
      { error: 'Ein Fehler ist aufgetreten' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Bitte melden Sie sich an' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const productId = searchParams.get('productId');
    const size = searchParams.get('size');

    if (!productId) {
      return NextResponse.json(
        { error: 'Produkt-ID ist erforderlich' },
        { status: 400 }
      );
    }

    await prisma.cartItem.deleteMany({
      where: {
        userId: session.user.id,
        productId,
        size: size || null,
      },
    });

    return NextResponse.json({ message: 'Artikel entfernt' });
  } catch (error) {
    console.error('Cart delete error:', error);
    return NextResponse.json(
      { error: 'Ein Fehler ist aufgetreten' },
      { status: 500 }
    );
  }
}
