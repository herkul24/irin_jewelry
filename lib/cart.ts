
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  size?: string;
}

interface CartStore {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  addToCart: (item: {
    productId: string;
    productName: string;
    productImage: string;
    price: number;
    quantity: number;
    size?: string;
  }) => void;
  removeItem: (id: string, size?: string) => void;
  updateQuantity: (id: string, quantity: number, size?: string) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (item) => {
        const { items } = get();
        const existingItemIndex = items.findIndex(
          (i) => i.id === item.id && i.size === item.size
        );
        
        if (existingItemIndex > -1) {
          const updatedItems = [...items];
          updatedItems[existingItemIndex].quantity += item.quantity || 1;
          set({ items: updatedItems });
        } else {
          set({
            items: [...items, { ...item, quantity: item.quantity || 1 }]
          });
        }
      },

      addToCart: (item) => {
        const { items } = get();
        const cartItem = {
          id: item.productId,
          name: item.productName,
          price: item.price,
          image: item.productImage,
          quantity: item.quantity,
          size: item.size || 'Standard',
        };

        const existingItemIndex = items.findIndex(
          (i) => i.id === cartItem.id && i.size === cartItem.size
        );
        
        if (existingItemIndex > -1) {
          const updatedItems = [...items];
          updatedItems[existingItemIndex].quantity += cartItem.quantity;
          set({ items: updatedItems });
        } else {
          set({
            items: [...items, cartItem]
          });
        }
      },
      
      removeItem: (id, size) => {
        set({
          items: get().items.filter(
            (item) => !(item.id === id && item.size === size)
          )
        });
      },
      
      updateQuantity: (id, quantity, size) => {
        if (quantity <= 0) {
          get().removeItem(id, size);
          return;
        }
        
        set({
          items: get().items.map((item) =>
            item.id === id && item.size === size
              ? { ...item, quantity }
              : item
          )
        });
      },
      
      clearCart: () => set({ items: [] }),
      
      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },
      
      getTotalPrice: () => {
        return get().items.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        );
      },
    }),
    {
      name: 'irin-jewelry-cart',
      skipHydration: true,
    }
  )
);
