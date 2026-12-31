export type Product = {
  id: number;
  title: string;
  price: number;
};

export const allProducts: Product[] = [
  { id: 1, title: 'Кружка', price: 12 },
  { id: 2, title: 'Тарелка', price: 18 },
];
