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
    image:
      'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'pen-pack',
    categoryId: 'stationery',
    name: 'Blue Gel Pen Pack',
    price: 60,
    quantity: 'Pack of 5',
    image:
      'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'energy-bar',
    categoryId: 'snacks',
    name: 'Chocolate Energy Bar',
    price: 45,
    quantity: '40 g',
    image:
      'https://images.unsplash.com/photo-1575377427642-087cf684f29d?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'trail-mix',
    categoryId: 'snacks',
    name: 'Roasted Trail Mix',
    price: 75,
    quantity: '100 g',
    image:
      'https://images.unsplash.com/photo-1599599810694-b5b37304c041?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'laptop-stand',
    categoryId: 'study-gear',
    name: 'Foldable Laptop Stand',
    price: 599,
    quantity: '1 piece',
    image:
      'https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'desk-lamp',
    categoryId: 'study-gear',
    name: 'USB Study Lamp',
    price: 349,
    quantity: '1 piece',
    image:
      'https://images.unsplash.com/photo-1534281309193-8b5e6d6a11e3?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'steel-bottle',
    categoryId: 'bottles',
    name: 'Stainless Steel Bottle',
    price: 399,
    quantity: '750 ml',
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'sipper',
    categoryId: 'bottles',
    name: 'Campus Sports Sipper',
    price: 249,
    quantity: '600 ml',
    image:
      'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=600&q=80',
  },
];
