export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  {
    id: 'stationery',
    name: 'Stationery',
    image: 'stationery',
  },
  {
    id: 'snacks',
    name: 'Quick Snacks',
    image: 'snacks',
  },
  {
    id: 'study-gear',
    name: 'Study Gear',
    image: 'study-gear',
  },
  {
    id: 'bottles',
    name: 'Bottles',
    image: 'bottles',
  },
  {
    id: 'hostel',
    name: 'Hostel Essentials',
    image: 'hostel',
  },
];
