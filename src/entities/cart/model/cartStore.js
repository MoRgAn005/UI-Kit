import { create } from 'zustand';

const useCartStore = create((set) => ({
  items: [],

  addToCart: (product) => set((state) => {
    const exists = state.items.find((item) => item.id === product.id);

    if (exists) {
      return {
        items: state.items.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        ),
      };
    }

    return { items: [...state.items, { ...product, quantity: 1 }] };
  }),

  decreaseQuantity: (id) => set((state) => ({
    items: state.items
      .map((item) => item.id === id ? { ...item, quantity: item.quantity - 1 } : item)
      .filter((item) => item.quantity > 0),
  })),

  removeFromCart: (id) => set((state) => ({
    items: state.items.filter((item) => item.id !== id),
  })),

  clearCart: () => set({ items: [] }),
}));

export default useCartStore;
