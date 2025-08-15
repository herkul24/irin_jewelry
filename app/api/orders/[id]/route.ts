

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../../../lib/auth';
import { prisma } from '../../../../lib/db';

export const dynamic = 'force-dynamic';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Bitte melden Sie sich an' },
        { status: 401 }
      );
    }

    const { id } = params;

    // Find order by ID and verify ownership
    const order = await prisma.order.findFirst({
      where: {
        AND: [
          { orderNumber: id },
          { userId: session.user.id }
        ]
      },
      include: {
        orderItems: true,
      },
    });

    if (!order) {
      return NextResponse.json(
        { error: 'Bestellung nicht gefunden' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      order: {
        id: order.id,
        orderNumber: order.orderNumber,
        totalAmount: order.totalAmount,
        status: order.status,
        paymentMethod: order.paymentMethod,
        createdAt: order.createdAt,
        shippingAddress: {
          name: order.shippingName,
          email: order.shippingEmail,
          phone: order.shippingPhone,
          address: order.shippingAddress,
          city: order.shippingCity,
          postal: order.shippingPostal,
          country: order.shippingCountry,
        },
        billingAddress: {
          name: order.billingName,
          email: order.billingEmail,
          phone: order.billingPhone,
          address: order.billingAddress,
          city: order.billingCity,
          postal: order.billingPostal,
          country: order.billingCountry,
        },
        notes: order.notes,
        items: order.orderItems.map(item => ({
          id: item.id,
          productId: item.productId,
          productName: item.productName,
          productImage: item.productImage,
          quantity: item.quantity,
          price: item.price,
          size: item.size,
        })),
      }
    });
  } catch (error) {
    console.error('Order fetch error:', error);
    return NextResponse.json(
      { error: 'Ein Fehler ist aufgetreten' },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Bitte melden Sie sich an' },
        { status: 401 }
      );
    }

    const { id } = params;
    const { status } = await req.json();

    // Only allow certain status updates by customers
    const allowedStatuses = ['cancelled'];
    if (!allowedStatuses.includes(status)) {
      return NextResponse.json(
        { error: 'Status-Update nicht erlaubt' },
        { status: 403 }
      );
    }

    // Find order and verify ownership
    const order = await prisma.order.findFirst({
      where: {
        AND: [
          { orderNumber: id },
          { userId: session.user.id }
        ]
      },
    });

    if (!order) {
      return NextResponse.json(
        { error: 'Bestellung nicht gefunden' },
        { status: 404 }
      );
    }

    // Check if order can be cancelled
    if (order.status === 'shipped' || order.status === 'delivered') {
      return NextResponse.json(
        { error: 'Bestellung kann nicht mehr storniert werden' },
        { status: 400 }
      );
    }

    // Update order status
    const updatedOrder = await prisma.order.update({
      where: { id: order.id },
      data: { status },
      include: {
        orderItems: true,
      },
    });

    return NextResponse.json({
      message: 'Bestellung erfolgreich aktualisiert',
      order: {
        id: updatedOrder.id,
        orderNumber: updatedOrder.orderNumber,
        status: updatedOrder.status,
        updatedAt: updatedOrder.updatedAt,
      }
    });
  } catch (error) {
    console.error('Order update error:', error);
    return NextResponse.json(
      { error: 'Ein Fehler ist aufgetreten' },
      { status: 500 }
    );
  }
}
