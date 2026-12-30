import { useCartStore } from './cart-store';

const initStore = () => {
  const store = useCartStore.getInitialState();

  useCartStore.setState(store);
};

beforeEach(initStore);

describe('addProduct', () => {
  it('adds a new product with quantity 1', () => {
    const { addProduct } = useCartStore.getState();

    addProduct(1);

    const store = useCartStore.getState();

    expect(store.productsCount[0]?.count).toEqual(1);
    expect(store.productsCount[0]?.id).toEqual(1);
  });

  it('increases quantity when adding the same product twice', () => {
    const { addProduct } = useCartStore.getState();

    addProduct(1);
    addProduct(1);

    const store = useCartStore.getState();

    expect(store.productsCount).toHaveLength(1);
    expect(store.productsCount[0]?.count).toEqual(2);
  });

  it('two elements in array', () => {
    const { addProduct } = useCartStore.getState();

    addProduct(5);
    addProduct(3);

    const store = useCartStore.getState();

    expect(store.productsCount).toEqual([
      { id: 5, count: 1 },
      { id: 3, count: 1 },
    ]);
  });
});

describe('reduceProduct', () => {
  it('reduces product count on reduceProduct', () => {
    const { addProduct, reduceProduct } = useCartStore.getState();

    addProduct(5);
    addProduct(5);
    addProduct(5);

    reduceProduct(5);

    const store = useCartStore.getState();

    expect(store.productsCount[0].count).toEqual(2);
  });

  it('empty array after reduce 1 product', () => {
    const { addProduct, reduceProduct } = useCartStore.getState();

    addProduct(1);
    reduceProduct(1);

    const store = useCartStore.getState();

    expect(store.productsCount).toEqual([]);
  });

  it('don"t change cart on reducing wrong ID', () => {
    const { addProduct, reduceProduct } = useCartStore.getState();

    addProduct(1);
    reduceProduct(9999);

    const store = useCartStore.getState();

    expect(store.productsCount).toEqual([{ id: 1, count: 1 }]);
  });
});

describe('removeProduct', () => {
  it('removes correct product', () => {
    const { addProduct, removeProduct } = useCartStore.getState();

    addProduct(1);
    addProduct(5);
    removeProduct(1);

    const store = useCartStore.getState();

    expect(store.productsCount).toEqual([{ id: 5, count: 1 }]);
  });
});
