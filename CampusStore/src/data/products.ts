export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  {
    id: 'notebook',
    categoryId: 'stationery',
    name: 'A5 Ruled Notebook',
    price: 89,
    quantity: '200 pages',
    image: 'notebook',
  },
  {
    id: 'pen-pack',
    categoryId: 'stationery',
    name: 'Blue Gel Pen Pack',
    price: 60,
    quantity: 'Pack of 5',
    image: 'pen-pack',
  },
  {
    id: 'energy-bar',
    categoryId: 'snacks',
    name: 'Chocolate Energy Bar',
    price: 45,
    quantity: '40 g',
    image: 'energy-bar',
  },
  {
    id: 'trail-mix',
    categoryId: 'snacks',
    name: 'Roasted Trail Mix',
    price: 75,
    quantity: '100 g',
    image: 'trail-mix',
  },
  {
    id: 'laptop-stand',
    categoryId: 'study-gear',
    name: 'Foldable Laptop Stand',
    price: 599,
    quantity: '1 piece',
    image: 'laptop-stand',
  },
  {
    id: 'desk-lamp',
    categoryId: 'study-gear',
    name: 'USB Study Lamp',
    price: 349,
    quantity: '1 piece',
    image: 'desk-lamp',
  },
  {
    id: 'steel-bottle',
    categoryId: 'bottles',
    name: 'Stainless Steel Bottle',
    price: 399,
    quantity: '750 ml',
    image: 'steel-bottle',
  },
  {
    id: 'sipper',
    categoryId: 'bottles',
    name: 'Campus Sports Sipper',
    price: 249,
    quantity: '600 ml',
    image: 'sipper',
  },
];
