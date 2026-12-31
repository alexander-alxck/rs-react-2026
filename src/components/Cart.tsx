import type { Product } from '../data/products';
import { useCartStore } from '../stores/cart-store';

export function Cart({ products }: { products: Product[] }) {
  const { productsCount, addProduct, removeProduct, reduceProduct } = useCartStore();

  const productsWithCount = productsCount
    .map((item) => {
      const product = products.find((currProduct) => currProduct.id === item.id);

      if (product !== undefined) {
        return { count: item.count, product };
      }

      return null;
    })
    .filter((item) => item !== null);

  const totalPrice = productsWithCount.reduce((acc, curr) => {
    acc += curr.product.price * curr.count;

    return acc;
  }, 0);

  const totalCount = productsWithCount.reduce((acc, curr) => {
    acc += curr.count;

    return acc;
  }, 0);

  return (
    <div>
      <h3>Корзина</h3>
      <h3>Товары:</h3>
      {productsWithCount.map((cart) => {
        return (
          <div key={cart.product.id}>
            <div>Название: {cart.product.title}</div>
            <div>цена: {cart.product.price}</div>
            <div>количество: {cart.count}</div>
            <button onClick={() => addProduct(cart.product.id)}>+</button>
            <button onClick={() => reduceProduct(cart.product.id)}>-</button>
            <button onClick={() => removeProduct(cart.product.id)}>Удалить</button>
          </div>
        );
      })}

      <h4>Итого {totalPrice}</h4>
      <h4>Количество {totalCount}</h4>
    </div>
  );
}
