

'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { ShoppingBag, User, Menu, X, Gem, ChevronDown } from 'lucide-react';
import { useCart } from '../lib/cart';
import { Button } from './ui/button';
import { SearchButton } from './search';
import WishlistButton from './wishlist-button';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSchmuckDropdownOpen, setIsSchmuckDropdownOpen] = useState(false);
  const { data: session } = useSession();
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  const schmuckSubCategories = [
    { name: 'Halskette', href: '/products?category=Schmuck&subcategory=Halskette' },
    { name: 'Ohringe', href: '/products?category=Schmuck&subcategory=Ohringe' },
    { name: 'Ringe', href: '/products?category=Schmuck&subcategory=Ringe' },
    { name: 'Armbänder', href: '/products?category=Schmuck&subcategory=Armbänder' },
    { name: 'Kinder', href: '/products?category=Schmuck&subcategory=Kinder' },
    { name: 'Accessories', href: '/products?category=Accessories' },
  ];

  const navigation = [
    { name: 'Schmuck', href: '/products?category=Schmuck', hasDropdown: true },
    { name: 'Handmade', href: '/products?category=Handmade' },
    { name: 'SALE', href: '/products?sale=true' },
    { name: 'Workshops', href: '/workshops' },
    { name: 'Über IRIN', href: '/about' },
  ];

  return (
    <header className="bg-white/95 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Gem className="h-8 w-8 text-amber-500" />
            <span className="text-xl font-bold text-gray-900">
              IRIN Jewelry
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navigation.map((item) => (
              <div key={item.name} className="relative">
                {item.hasDropdown ? (
                  <div 
                    className="relative group"
                    onMouseEnter={() => setIsSchmuckDropdownOpen(true)}
                    onMouseLeave={() => setIsSchmuckDropdownOpen(false)}
                  >
                    <Link
                      href={item.href}
                      className="flex items-center text-gray-600 hover:text-amber-600 transition-colors duration-200 font-medium text-sm"
                    >
                      {item.name}
                      <ChevronDown className="ml-1 h-4 w-4" />
                    </Link>
                    
                    {/* Verbessertes Dropdown Menü */}
                    <div
                      className={`absolute top-full left-0 mt-2 w-48 bg-white rounded-md shadow-xl border border-gray-100 py-2 z-50 transition-all duration-200 ${
                        isSchmuckDropdownOpen 
                          ? 'opacity-100 visible transform translate-y-0' 
                          : 'opacity-0 invisible transform translate-y-2'
                      }`}
                      style={{
                        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)',
                      }}
                      onMouseEnter={() => setIsSchmuckDropdownOpen(true)}
                      onMouseLeave={() => setIsSchmuckDropdownOpen(false)}
                    >
                      {schmuckSubCategories.map((subItem) => (
                        <Link
                          key={subItem.name}
                          href={subItem.href}
                          className="block px-4 py-3 text-sm text-gray-600 hover:text-amber-600 hover:bg-amber-50 transition-all duration-150 border-l-4 border-transparent hover:border-amber-400 hover:shadow-sm"
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className="text-gray-600 hover:text-amber-600 transition-colors duration-200 font-medium text-sm"
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <SearchButton />

            {/* Wishlist */}
            <WishlistButton />

            {/* Cart */}
            <Link href="/cart" className="relative">
              <Button variant="ghost" size="icon">
                <ShoppingBag className="h-5 w-5 text-gray-600" />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-amber-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                    {totalItems}
                  </span>
                )}
              </Button>
            </Link>

            {/* User Menu */}
            <div className="flex items-center space-x-2">
              {session?.user ? (
                <div className="flex items-center space-x-2">
                  <span className="hidden sm:block text-sm text-gray-600">
                    Hallo, {(session.user as any)?.firstName || session.user.name?.split(' ')[0]}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => signOut()}
                    className="text-gray-600 hover:text-amber-600"
                  >
                    Abmelden
                  </Button>
                </div>
              ) : (
                <div className="hidden sm:flex space-x-2">
                  <Link href="/auth/signin">
                    <Button variant="ghost" size="sm" className="text-gray-600 hover:text-amber-600">
                      Anmelden
                    </Button>
                  </Link>
                  <Link href="/auth/signup">
                    <Button size="sm" className="bg-amber-500 hover:bg-amber-600 text-white">
                      Registrieren
                    </Button>
                  </Link>
                </div>
              )}
              
              <Button variant="ghost" size="icon" className="sm:hidden">
                <User className="h-5 w-5 text-gray-600" />
              </Button>
            </div>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-100">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => (
                <div key={item.name}>
                  <Link
                    href={item.href}
                    className="block px-3 py-2 text-gray-600 hover:text-amber-600 hover:bg-gray-50 rounded-md transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                  {item.hasDropdown && (
                    <div className="ml-6 space-y-1">
                      {schmuckSubCategories.map((subItem) => (
                        <Link
                          key={subItem.name}
                          href={subItem.href}
                          className="block px-3 py-1 text-sm text-gray-500 hover:text-amber-600 hover:bg-gray-50 rounded-md transition-colors"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              
              {!session?.user && (
                <div className="pt-2 space-y-2">
                  <Link
                    href="/auth/signin"
                    className="block px-3 py-2 text-gray-600 hover:text-amber-600 hover:bg-gray-50 rounded-md transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Anmelden
                  </Link>
                  <Link
                    href="/auth/signup"
                    className="block px-3 py-2 bg-amber-500 text-white rounded-md hover:bg-amber-600 transition-colors text-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Registrieren
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
