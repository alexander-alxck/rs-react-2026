import { Cart } from './components/Cart';
import { ThemeSwitcher } from './components/ThemeSwitcher';
import { useCartStore } from './stores/cart-store';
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
  const addProduct = useCartStore((state) => state.addProduct);
  const products = useCatalogStore((state) => state.products);

  return (
    <main>
      <ThemeSwitcher />
      {products.map((product) => (
        <div key={product.id} className="product">
          {product.price}byn {product.title}
          <button onClick={() => addProduct(product.id)}>Добавить</button>
        </div>
      ))}
      <Cart products={products} />
    </main>
  );
}
