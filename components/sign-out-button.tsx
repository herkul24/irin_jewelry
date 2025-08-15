

'use client';

import { signOut, useSession } from 'next-auth/react';
import { useCart } from '../lib/cart';
import { useWishlist } from '../lib/wishlist';
import { Button } from './ui/button';

interface SignOutButtonProps {
  className?: string;
  variant?: 'ghost' | 'outline' | 'default';
  size?: 'sm' | 'default' | 'lg';
}

export default function SignOutButton({ className, variant = 'ghost', size = 'sm' }: SignOutButtonProps) {
  const { data: session } = useSession();
  const { clearCart } = useCart();
  const { clearWishlist } = useWishlist();

  const handleSignOut = async () => {
    try {
      // Clear local storage data
      clearCart();
      clearWishlist();
      
      // Clear other localStorage items
      localStorage.removeItem('irin-jewelry-cart');
      localStorage.removeItem('irin-wishlist');
      
      // Sign out
      await signOut({ 
        redirect: false,
        callbackUrl: '/' 
      });
      
      // Force page reload to clear any remaining state
      window.location.href = '/';
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  if (!session?.user) {
    return null;
  }

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleSignOut}
      className={className}
    >
      Abmelden
    </Button>
  );
}
