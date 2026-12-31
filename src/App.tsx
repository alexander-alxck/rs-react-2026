import { Route, Routes } from 'react-router';
import { Catalog } from './components/Catalog';
import { Layout } from './components/Layout';
import { useCatalogStore } from './stores/catalog-store';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole Mini-shop here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */
export function App() {
  const products = useCatalogStore((state) => state.products);

  return (
    <Routes>
      <Route element={<Layout products={products} />}>
        <Route path="/" element={<Catalog products={products} />} />
        <Route path="/cart" element={null} />
      </Route>
    </Routes>
  );
}
