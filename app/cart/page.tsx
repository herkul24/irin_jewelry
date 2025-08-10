
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, Minus, Plus, Trash2, ShoppingCart, ArrowRight } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { useCart } from '../../lib/cart';
import toast from 'react-hot-toast';

export default function CartPage() {
  const { data: session } = useSession();
  const { items, removeItem, updateQuantity, getTotalPrice, getTotalItems } = useCart();
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const totalPrice = getTotalPrice();
  const totalItems = getTotalItems();

  const handleQuantityChange = (id: string, newQuantity: number, size?: string) => {
    if (newQuantity <= 0) {
      removeItem(id, size);
      toast.success('Artikel aus dem Warenkorb entfernt');
    } else {
      updateQuantity(id, newQuantity, size);
    }
  };

  const handleRemoveItem = (id: string, name: string, size?: string) => {
    removeItem(id, size);
    toast.success(`${name} aus dem Warenkorb entfernt`);
  };

  const handleCheckout = () => {
    if (!session?.user) {
      toast.error('Bitte melden Sie sich an, um fortzufahren');
      router.push('/auth/signin?callbackUrl=/cart');
      return;
    }
    
    router.push('/checkout');
  };

  if (items.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <ShoppingCart className="h-24 w-24 text-gray-300 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Ihr Warenkorb ist leer
          </h2>
          <p className="text-gray-600 mb-8">
            Entdecken Sie unsere wunderschöne Schmuckkollektion und finden Sie Ihr perfektes Stück.
          </p>
          <Link href="/products">
            <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-white">
              Zur Kollektion
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        Warenkorb ({totalItems} {totalItems === 1 ? 'Artikel' : 'Artikel'})
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={`${item.id}-${item.size || 'no-size'}`}
              className="flex items-center space-x-4 bg-white p-6 rounded-lg border border-gray-200 shadow-sm"
            >
              {/* Product Image */}
              <div className="relative w-20 h-20 flex-shrink-0">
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

              {/* Product Details */}
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-medium text-gray-900 truncate">
                  {item.name}
                </h3>
                {item.size && (
                  <p className="text-sm text-gray-500">Größe: {item.size}</p>
                )}
                <p className="text-lg font-semibold text-amber-600">
                  CHF {item.price.toFixed(2)}
                </p>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuantityChange(item.id, item.quantity - 1, item.size)}
                  disabled={isLoading}
                  className="h-8 w-8 p-0"
                >
                  <Minus className="h-4 w-4" />
                </Button>
                
                <span className="text-center min-w-[2rem] text-sm font-medium">
                  {item.quantity}
                </span>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuantityChange(item.id, item.quantity + 1, item.size)}
                  disabled={isLoading}
                  className="h-8 w-8 p-0"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              {/* Total Price */}
              <div className="text-right">
                <p className="text-lg font-semibold text-gray-900">
                  CHF {(item.price * item.quantity).toFixed(2)}
                </p>
              </div>

              {/* Remove Button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleRemoveItem(item.id, item.name, item.size)}
                disabled={isLoading}
                className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Bestellübersicht
            </h2>
            
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Zwischensumme</span>
                <span className="text-gray-900">CHF {totalPrice.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Versand</span>
                <span className="text-gray-900">
                  {totalPrice >= 100 ? 'Kostenlos' : 'CHF 9.90'}
                </span>
              </div>
              
              {totalPrice >= 100 && (
                <div className="flex justify-between text-sm text-green-600">
                  <span>Kostenloser Versand</span>
                  <span>-CHF 9.90</span>
                </div>
              )}
            </div>
            
            <div className="border-t pt-4 mb-6">
              <div className="flex justify-between text-lg font-semibold">
                <span>Gesamtsumme</span>
                <span className="text-amber-600">
                  CHF {(totalPrice >= 100 ? totalPrice : totalPrice + 9.90).toFixed(2)}
                </span>
              </div>
            </div>

            {totalPrice < 100 && (
              <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
                <p className="text-sm text-blue-800">
                  Nur noch CHF {(100 - totalPrice).toFixed(2)} für kostenlosen Versand!
                </p>
              </div>
            )}

            <Button
              onClick={handleCheckout}
              disabled={isLoading}
              className="w-full bg-amber-500 hover:bg-amber-600 text-white"
              size="lg"
            >
              Zur Kasse
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>

            {!session?.user && (
              <p className="text-sm text-gray-600 text-center mt-4">
                Sie müssen sich anmelden, um fortzufahren
              </p>
            )}
          </div>

          {/* Continue Shopping */}
          <div className="text-center">
            <Link
              href="/products"
              className="text-amber-600 hover:text-amber-500 font-medium inline-flex items-center"
            >
              <ArrowRight className="h-4 w-4 mr-2 rotate-180" />
              Weiter einkaufen
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
