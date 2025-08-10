
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../../lib/auth';
import { prisma } from '../../../lib/db';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Bitte melden Sie sich an' },
        { status: 401 }
      );
    }

    const {
      items,
      totalAmount,
      paymentMethod,
      shippingAddress,
      billingAddress,
      notes,
    } = await req.json();

    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: 'Keine Artikel in der Bestellung' },
        { status: 400 }
      );
    }

    if (!shippingAddress?.name || !shippingAddress?.email || !shippingAddress?.address) {
      return NextResponse.json(
        { error: 'Lieferadresse ist unvollständig' },
        { status: 400 }
      );
    }

    // Generate order number
    const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

    // Create order
    const order = await prisma.order.create({
      data: {
        userId: session.user.id,
        orderNumber,
        totalAmount,
        paymentMethod,
        
        // Shipping Address
        shippingName: shippingAddress.name,
        shippingEmail: shippingAddress.email,
        shippingPhone: shippingAddress.phone || '',
        shippingAddress: shippingAddress.address,
        shippingCity: shippingAddress.city,
        shippingPostal: shippingAddress.postal,
        shippingCountry: shippingAddress.country,
        
        // Billing Address (if different)
        billingName: billingAddress?.name || shippingAddress.name,
        billingEmail: billingAddress?.email || shippingAddress.email,
        billingPhone: billingAddress?.phone || shippingAddress.phone || '',
        billingAddress: billingAddress?.address || shippingAddress.address,
        billingCity: billingAddress?.city || shippingAddress.city,
        billingPostal: billingAddress?.postal || shippingAddress.postal,
        billingCountry: billingAddress?.country || shippingAddress.country,
        
        notes: notes || '',
        
        // Create order items
        orderItems: {
          create: items.map((item: any) => ({
            productId: item.productId,
            productName: item.productName,
            productImage: item.productImage,
            quantity: item.quantity,
            price: item.price,
            size: item.size,
          })),
        },
      },
      include: {
        orderItems: true,
      },
    });

    // Clear user's cart
    await prisma.cartItem.deleteMany({
      where: { userId: session.user.id },
    });

    return NextResponse.json({
      message: 'Bestellung erfolgreich erstellt',
      order: {
        id: order.id,
        orderNumber: order.orderNumber,
        totalAmount: order.totalAmount,
        status: order.status,
        createdAt: order.createdAt,
        items: order.orderItems,
      },
    });
  } catch (error) {
    console.error('Order creation error:', error);
    return NextResponse.json(
      { error: 'Ein Fehler ist aufgetreten beim Erstellen der Bestellung' },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Bitte melden Sie sich an' },
        { status: 401 }
      );
    }

    const orders = await prisma.order.findMany({
      where: { userId: session.user.id },
      include: {
        orderItems: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ orders });
  } catch (error) {
    console.error('Orders fetch error:', error);
    return NextResponse.json(
      { error: 'Ein Fehler ist aufgetreten' },
      { status: 500 }
    );
  }
}
