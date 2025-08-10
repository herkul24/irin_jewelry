
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, Heart, Share2, Star, ChevronLeft, Minus, Plus, Shield, Truck, RefreshCw } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { useCart } from '../lib/cart';
import { useWishlist } from '../lib/wishlist';
import { Product } from '../lib/products';
import ProductCard from './product-card';
import toast from 'react-hot-toast';

interface ProductDetailsProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetails({ product, relatedProducts }: ProductDetailsProps) {
  const [imageError, setImageError] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const { addItem } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  
  const isWishlisted = isInWishlist(product.id);

  // Combine main image with additional images
  const allImages = [product.image, ...(product.images || [])];
  const currentImage = allImages[selectedImageIndex] || product.image;

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: quantity,
    });
    
    toast.success(`${quantity} x ${product.name} zum Warenkorb hinzugefügt!`);
  };

  const handleWishlist = () => {
    const wishlistItem = {
      id: product.id,
      name: product.name,
      price: product.price,
      salePrice: product.salePrice,
      images: [product.image, ...(product.images || [])],
      category: product.category,
    };

    if (isWishlisted) {
      removeFromWishlist(product.id);
      toast.success('Aus Merkliste entfernt!');
    } else {
      addToWishlist(wishlistItem);
      toast.success('Zur Merkliste hinzugefügt!');
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: product.description,
          url: window.location.href,
        });
      } catch (error) {
        // Fallback to copying to clipboard
        navigator.clipboard.writeText(window.location.href);
        toast.success('Link in die Zwischenablage kopiert!');
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link in die Zwischenablage kopiert!');
    }
  };

  const incrementQuantity = () => setQuantity(q => q + 1);
  const decrementQuantity = () => setQuantity(q => Math.max(1, q - 1));

  const savings = product.originalPrice ? product.originalPrice - product.price : 0;
  const savingsPercentage = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="space-y-12">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-gray-600">
        <Link href="/products" className="flex items-center hover:text-amber-600">
          <ChevronLeft className="h-4 w-4 mr-1" />
          Zurück zu allen Produkten
        </Link>
      </nav>

      {/* Product Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div className="space-y-4">
          {/* Main Image */}
          <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-100">
            {!imageError ? (
              <Image
                src={currentImage}
                alt={product.name}
                fill
                className="object-cover"
                priority
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-100">
                <div className="text-gray-400 text-center">
                  <div className="h-16 w-16 mx-auto mb-4 rounded-full bg-gray-200 flex items-center justify-center">
                    <ShoppingBag className="h-8 w-8" />
                  </div>
                  <p className="font-medium">Produktbild nicht verfügbar</p>
                </div>
              </div>
            )}

            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {product.isNew && (
                <Badge className="bg-green-500 text-white">Neu</Badge>
              )}
              {product.isSale && (
                <Badge className="bg-red-500 text-white">
                  -{savingsPercentage}%
                </Badge>
              )}
            </div>
          </div>

          {/* Image Thumbnails */}
          {allImages.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {allImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImageIndex === index
                      ? 'border-amber-500'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${product.name} Bild ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <Badge variant="secondary" className="mb-3">
              {product.category}
            </Badge>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {product.name}
            </h1>
            
            {/* Price */}
            <div className="flex items-center space-x-4 mb-4">
              <span className="text-3xl font-bold text-amber-600">
                CHF {product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <div className="flex items-center space-x-2">
                  <span className="text-lg text-gray-500 line-through">
                    CHF {product.originalPrice.toFixed(2)}
                  </span>
                  <Badge className="bg-green-100 text-green-800">
                    Sparen Sie CHF {savings.toFixed(2)}
                  </Badge>
                </div>
              )}
            </div>

            {/* Rating (placeholder) */}
            <div className="flex items-center space-x-2 mb-6">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className="h-4 w-4 text-yellow-400 fill-current" 
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600">(12 Bewertungen)</span>
            </div>
          </div>

          {/* Description */}
          <div className="prose prose-sm max-w-none">
            <p className="text-gray-700 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Quantity Selector */}
          <div className="flex items-center space-x-4">
            <label className="text-sm font-medium text-gray-700">Menge:</label>
            <div className="flex items-center border border-gray-300 rounded-md">
              <Button
                variant="ghost"
                size="sm"
                onClick={decrementQuantity}
                disabled={quantity <= 1}
                className="h-10 w-10 p-0"
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="px-4 py-2 text-center min-w-[3rem]">
                {quantity}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={incrementQuantity}
                className="h-10 w-10 p-0"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            <Button
              onClick={handleAddToCart}
              className="w-full bg-amber-500 hover:bg-amber-600 text-white"
              size="lg"
            >
              <ShoppingBag className="h-5 w-5 mr-2" />
              In den Warenkorb - CHF {(product.price * quantity).toFixed(2)}
            </Button>
            
            <div className="flex space-x-2">
              <Button 
                variant="outline" 
                className={`flex-1 ${isWishlisted ? 'text-pink-600 border-pink-200 bg-pink-50' : ''}`}
                onClick={handleWishlist}
              >
                <Heart className={`h-4 w-4 mr-2 ${isWishlisted ? 'fill-pink-500 text-pink-500' : ''}`} />
                {isWishlisted ? 'Gespeichert' : 'Merkliste'}
              </Button>
              <Button variant="outline" onClick={handleShare}>
                <Share2 className="h-4 w-4 mr-2" />
                Teilen
              </Button>
            </div>
          </div>

          {/* Features */}
          <div className="border-t pt-6 space-y-4">
            <div className="flex items-center space-x-3 text-sm text-gray-600">
              <Shield className="h-5 w-5 text-green-500" />
              <span>Qualitätsgarantie und Echtheitszertifikat</span>
            </div>
            <div className="flex items-center space-x-3 text-sm text-gray-600">
              <Truck className="h-5 w-5 text-blue-500" />
              <span>Kostenloser Versand ab CHF 100</span>
            </div>
            <div className="flex items-center space-x-3 text-sm text-gray-600">
              <RefreshCw className="h-5 w-5 text-purple-500" />
              <span>14 Tage Rückgaberecht</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Ähnliche Produkte
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
