

import { Metadata } from 'next';
import WishlistPage from './wishlist-page';

export const metadata: Metadata = {
  title: 'Meine Merkliste - IRIN Jewelry',
  description: 'Ihre gespeicherten Lieblings-Schmuckstücke im Überblick',
};

export default function Wishlist() {
  return <WishlistPage />;
}
