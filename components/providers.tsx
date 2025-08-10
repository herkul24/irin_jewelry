
'use client';

import { SessionProvider } from 'next-auth/react';
import { ThemeProvider } from './theme-provider';
import { WishlistProvider } from '../lib/wishlist';
import { Toaster } from 'react-hot-toast';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        <WishlistProvider>
          {children}
        </WishlistProvider>
        <Toaster position="top-right" />
      </ThemeProvider>
    </SessionProvider>
  );
}
