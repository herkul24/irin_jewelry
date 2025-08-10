
import Image from 'next/image';
import { Package } from 'lucide-react';
import { CartItem } from '../lib/cart';

interface CheckoutSummaryProps {
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  total: number;
}

export default function CheckoutSummary({
  items,
  subtotal,
  shippingCost,
  total,
}: CheckoutSummaryProps) {
  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200 space-y-6">
      <div className="flex items-center space-x-2">
        <Package className="h-5 w-5 text-amber-500" />
        <h2 className="text-xl font-semibold text-gray-900">
          Ihre Bestellung
        </h2>
      </div>

      {/* Order Items */}
      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={`${item.id}-${item.size || 'no-size'}`}
            className="flex items-center space-x-3 py-3 border-b border-gray-100"
          >
            <div className="relative w-12 h-12 flex-shrink-0">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover rounded-md"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
              />
            </div>
            
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-gray-900 truncate">
                {item.name}
              </h4>
              {item.size && (
                <p className="text-xs text-gray-500">Größe: {item.size}</p>
              )}
              <p className="text-sm text-gray-600">
                {item.quantity}x CHF {item.price.toFixed(2)}
              </p>
            </div>
            
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">
                CHF {(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Price Summary */}
      <div className="space-y-3 pt-4 border-t border-gray-200">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Zwischensumme</span>
          <span className="text-gray-900">CHF {subtotal.toFixed(2)}</span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Versand</span>
          <span className="text-gray-900">
            {shippingCost > 0 ? `CHF ${shippingCost.toFixed(2)}` : 'Kostenlos'}
          </span>
        </div>
        
        {subtotal >= 100 && (
          <div className="flex justify-between text-sm text-green-600">
            <span>Versandkostenfrei ab CHF 100</span>
            <span>-CHF 9.90</span>
          </div>
        )}
        
        <div className="flex justify-between text-lg font-semibold pt-3 border-t border-gray-200">
          <span>Gesamtsumme</span>
          <span className="text-amber-600">CHF {total.toFixed(2)}</span>
        </div>
      </div>

      {/* Free Shipping Info */}
      {subtotal < 100 && (
        <div className="p-3 bg-blue-50 border border-blue-200 rounded-md">
          <p className="text-sm text-blue-800">
            💡 Nur noch CHF {(100 - subtotal).toFixed(2)} für kostenlosen Versand!
          </p>
        </div>
      )}
    </div>
  );
}
