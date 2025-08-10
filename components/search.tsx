
'use client';

import { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import Link from 'next/link';
import Image from 'next/image';
import { products, Product } from '../lib/products';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSearchResults([]);
      return;
    }

    const filtered = products.filter((product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.subcategory?.toLowerCase().includes(searchQuery.toLowerCase())
    ).slice(0, 6); // Limit to 6 results

    setSearchResults(filtered);
  }, [searchQuery]);

  const handleClose = () => {
    setSearchQuery('');
    setSearchResults([]);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-start justify-center pt-20">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl mx-4 max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-gray-200 flex items-center space-x-4">
          <Search className="h-5 w-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Suche nach Produkten..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 border-none focus:ring-0 text-lg"
            autoFocus
          />
          <Button variant="ghost" size="icon" onClick={handleClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Results */}
        <div className="max-h-96 overflow-y-auto">
          {searchResults.length > 0 ? (
            <div className="p-4 space-y-3">
              {searchResults.map((product: Product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.id}`}
                  onClick={handleClose}
                  className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <div className="w-12 h-12 relative flex-shrink-0">
                    <Image
                      src={product.images?.[0] || product.image}
                      alt={product.name}
                      fill
                      className="object-cover rounded"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{product.name}</h3>
                    <p className="text-sm text-gray-500">{product.category}</p>
                    <p className="font-semibold text-amber-600">
                      {product.salePrice ? (
                        <>
                          <span>{product.salePrice.toFixed(2)} CHF</span>
                          <span className="ml-2 line-through text-gray-400 text-sm">
                            {product.price.toFixed(2)} CHF
                          </span>
                        </>
                      ) : (
                        <span>{product.price.toFixed(2)} CHF</span>
                      )}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : searchQuery.trim() !== '' ? (
            <div className="p-8 text-center text-gray-500">
              <Search className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p>Keine Produkte für "{searchQuery}" gefunden.</p>
              <p className="text-sm mt-2">Versuche andere Suchbegriffe.</p>
            </div>
          ) : (
            <div className="p-8 text-center text-gray-400">
              <Search className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p>Beginne mit der Suche nach Produkten...</p>
            </div>
          )}
        </div>

        {searchResults.length > 0 && (
          <div className="p-4 border-t border-gray-200">
            <Link
              href={`/products?search=${encodeURIComponent(searchQuery)}`}
              onClick={handleClose}
              className="text-amber-600 hover:text-amber-700 text-sm font-medium"
            >
              Alle Ergebnisse für "{searchQuery}" anzeigen →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export function SearchButton() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="hidden sm:flex"
        onClick={() => setIsSearchOpen(true)}
      >
        <Search className="h-5 w-5 text-gray-600" />
      </Button>
      
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </>
  );
}
