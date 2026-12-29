import { Outlet } from 'react-router';
import { Cart } from './Cart';
import { Navigation } from './Navigation';
import { ThemeSwitcher } from './ThemeSwitcher';
import type { Product } from '../data/products';

export function Layout({ products }: { products: Product[] }) {
  return (
    <main>
      <ThemeSwitcher />
      <Navigation />
      <Outlet />
      <Cart products={products} />
    </main>
  );
}
