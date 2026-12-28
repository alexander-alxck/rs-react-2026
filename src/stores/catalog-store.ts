import { create } from 'zustand';
import { allProducts, type Product } from '../data/products';

type CatalogStore = {
  products: Product[];
};

export const useCatalogStore = create<CatalogStore>(() => ({
  products: allProducts,
}));
