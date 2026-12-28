import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ProductCount = {
  id: number;
  count: number;
};

type CartStore = {
  productsCount: ProductCount[];
  addProduct: (id: number) => void;
  removeProduct: (id: number) => void;
  reduceProduct: (id: number) => void;
};

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      productsCount: [],
      addProduct: (id: number) =>
        set((state) => {
          const currIdx = state.productsCount.findIndex((item) => item.id === id);
          const res = state.productsCount.slice();

          if (currIdx === -1) {
            res.push({ id, count: 1 });
          } else {
            res[currIdx] = { id, count: res[currIdx].count + 1 };
          }

          return {
            productsCount: res,
          };
        }),
      removeProduct: (id: number) =>
        set((state) => ({ productsCount: state.productsCount.filter((item) => item.id !== id) })),
      reduceProduct: (id: number) =>
        set((state) => {
          const currIdx = state.productsCount.findIndex((item) => item.id === id);
          if (currIdx === -1) return state;
          let res;

          if (state.productsCount[currIdx].count > 1) {
            res = state.productsCount.slice();
            res[currIdx] = { id, count: res[currIdx].count - 1 };
          } else {
            res = state.productsCount.filter((item) => item.id !== id);
          }

          return {
            productsCount: res,
          };
        }),
    }),
    { name: 'cart-store' },
  ),
);
