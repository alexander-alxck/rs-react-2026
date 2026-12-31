import type { Product } from '../data/products';
import { useCartStore } from '../stores/cart-store';

export function Catalog({ products }: { products: Product[] }) {
  const addProduct = useCartStore((state) => state.addProduct);

  return (
    <>
      <h1>Mini shop</h1>
      {products.map((product) => (
        <div key={product.id} className="product">
          {product.price}byn {product.title}
          <button onClick={() => addProduct(product.id)}>Добавить</button>
        </div>
      ))}
    </>
  );
}
