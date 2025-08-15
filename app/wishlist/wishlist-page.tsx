

'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, Trash2, ShoppingBag, ArrowLeft, Filter } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { useWishlist } from '../../lib/wishlist';
import { useCart } from '../../lib/cart';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';

export default function WishlistPage() {
  const { wishlistItems, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [sortBy, setSortBy] = useState<string>('name');
  const [filterBy, setFilterBy] = useState<string>('all');

  // Sort and filter items
  const filteredAndSortedItems = useMemo(() => {
    let items = [...wishlistItems];

    // Filter
    if (filterBy !== 'all') {
      items = items.filter(item => item.category === filterBy);
    }

    // Sort
    items.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'price-low':
          const priceA = a.salePrice || a.price;
          const priceB = b.salePrice || b.price;
          return priceA - priceB;
        case 'price-high':
          const priceAHigh = a.salePrice || a.price;
          const priceBHigh = b.salePrice || b.price;
          return priceBHigh - priceAHigh;
        case 'category':
          return a.category.localeCompare(b.category);
        default:
          return 0;
      }
    });

    return items;
  }, [wishlistItems, sortBy, filterBy]);

  // Get unique categories for filter
  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(wishlistItems.map(item => item.category))];
    return uniqueCategories.sort();
  }, [wishlistItems]);

  const handleAddToCart = (item: any) => {
    addToCart({
      productId: item.id,
      productName: item.name,
      productImage: item.images[0],
      price: item.salePrice || item.price,
      quantity: 1,
      size: 'Standard',
    });
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6">
            <Link href="/products" className="inline-flex items-center text-amber-600 hover:text-amber-700">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Zurück zum Shop
            </Link>
          </div>

          <div className="text-center py-16">
            <Heart className="h-16 w-16 text-gray-300 mx-auto mb-6" />
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Ihre Merkliste ist leer</h1>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Fügen Sie Ihre Lieblings-Schmuckstücke zur Merkliste hinzu, um sie später anzusehen oder zu kaufen.
            </p>
            <Link href="/products">
              <Button className="bg-amber-500 hover:bg-amber-600 text-white">
                Zum Shop
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/products" className="inline-flex items-center text-amber-600 hover:text-amber-700 mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Zurück zum Shop
          </Link>
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Meine Merkliste</h1>
              <p className="text-gray-600 mt-1">
                {wishlistItems.length} {wishlistItems.length === 1 ? 'Artikel' : 'Artikel'}
              </p>
            </div>
            
            {wishlistItems.length > 0 && (
              <Button
                variant="outline"
                onClick={clearWishlist}
                className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-300"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Alle entfernen
              </Button>
            )}
          </div>
        </div>

        {/* Filters and Sorting */}
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">Filter:</span>
              <Select value={filterBy} onValueChange={setFilterBy}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Kategorie" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Alle Kategorien</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700">Sortieren:</span>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Sortierung" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Name A-Z</SelectItem>
                  <SelectItem value="price-low">Preis niedrig-hoch</SelectItem>
                  <SelectItem value="price-high">Preis hoch-niedrig</SelectItem>
                  <SelectItem value="category">Kategorie</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Wishlist Items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredAndSortedItems.map((item) => (
            <div key={item.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
              {/* Product Image */}
              <div className="relative aspect-square">
                <Link href={`/products/${item.id}`}>
                  <Image
                    src={item.images[0]}
                    alt={item.name}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                  />
                </Link>
                
                {/* Sale Badge */}
                {item.salePrice && (
                  <Badge className="absolute top-2 left-2 bg-red-500 text-white">
                    Sale
                  </Badge>
                )}
                
                {/* Remove from Wishlist */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 bg-white/90 hover:bg-white text-red-500 hover:text-red-600"
                  onClick={() => removeFromWishlist(item.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
              
              {/* Product Info */}
              <div className="p-4">
                <div className="mb-2">
                  <Badge variant="outline" className="text-xs">
                    {item.category}
                  </Badge>
                </div>
                
                <Link href={`/products/${item.id}`}>
                  <h3 className="font-semibold text-gray-900 mb-2 hover:text-amber-600 transition-colors line-clamp-2">
                    {item.name}
                  </h3>
                </Link>
                
                <div className="mb-4">
                  {item.salePrice ? (
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-red-600">
                        {item.salePrice.toFixed(2)} CHF
                      </span>
                      <span className="text-sm text-gray-500 line-through">
                        {item.price.toFixed(2)} CHF
                      </span>
                    </div>
                  ) : (
                    <span className="text-lg font-bold text-amber-600">
                      {item.price.toFixed(2)} CHF
                    </span>
                  )}
                </div>
                
                {/* Actions */}
                <div className="space-y-2">
                  <Button
                    className="w-full bg-amber-500 hover:bg-amber-600 text-white"
                    onClick={() => handleAddToCart(item)}
                  >
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    In den Warenkorb
                  </Button>
                  
                  <Link href={`/products/${item.id}`} className="block">
                    <Button variant="outline" className="w-full">
                      Details anzeigen
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {filteredAndSortedItems.length === 0 && filterBy !== 'all' && (
          <div className="text-center py-8">
            <p className="text-gray-600">Keine Artikel in der ausgewählten Kategorie gefunden.</p>
            <Button
              variant="outline"
              onClick={() => setFilterBy('all')}
              className="mt-4"
            >
              Alle Kategorien anzeigen
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
