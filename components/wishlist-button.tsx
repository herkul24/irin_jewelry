
'use client';

import { useState } from 'react';
import { Heart, X } from 'lucide-react';
import { Button } from './ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { useWishlist } from '../lib/wishlist';

interface WishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function WishlistModal({ isOpen, onClose }: WishlistModalProps) {
  const { wishlistItems, removeFromWishlist } = useWishlist();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-start justify-center pt-20">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl mx-4 max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Meine Merkliste</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="max-h-96 overflow-y-auto">
          {wishlistItems.length > 0 ? (
            <div className="p-4 space-y-3">
              {wishlistItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <Link href={`/products/${item.id}`} onClick={onClose} className="flex items-center space-x-4 flex-1">
                    <div className="w-12 h-12 relative flex-shrink-0">
                      <Image
                        src={item.images[0]}
                        alt={item.name}
                        fill
                        className="object-cover rounded"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{item.name}</h3>
                      <p className="text-sm text-gray-500">{item.category}</p>
                      <p className="font-semibold text-amber-600">
                        {item.salePrice ? (
                          <>
                            <span>{item.salePrice.toFixed(2)} CHF</span>
                            <span className="ml-2 line-through text-gray-400 text-sm">
                              {item.price.toFixed(2)} CHF
                            </span>
                          </>
                        ) : (
                          <span>{item.price.toFixed(2)} CHF</span>
                        )}
                      </p>
                    </div>
                  </Link>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeFromWishlist(item.id)}
                    className="text-gray-400 hover:text-red-500"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center text-gray-500">
              <Heart className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p>Deine Merkliste ist leer.</p>
              <p className="text-sm mt-2">Füge Produkte hinzu, die dir gefallen!</p>
            </div>
          )}
        </div>

        {wishlistItems.length > 0 && (
          <div className="p-4 border-t border-gray-200">
            <Link
              href="/wishlist"
              onClick={onClose}
              className="text-amber-600 hover:text-amber-700 text-sm font-medium"
            >
              Komplette Merkliste anzeigen →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default function WishlistButton() {
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const { getTotalWishlistItems } = useWishlist();
  const totalWishlistItems = getTotalWishlistItems();

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="hidden sm:flex relative"
        onClick={() => setIsWishlistOpen(true)}
      >
        <Heart className="h-5 w-5 text-gray-600" />
        {totalWishlistItems > 0 && (
          <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
            {totalWishlistItems}
          </span>
        )}
      </Button>

      <WishlistModal
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
      />
    </>
  );
}
