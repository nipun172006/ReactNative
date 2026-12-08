BEGIN;

-- Stationery can be inserted in Table Editor first. The unique name skips it
-- in this batch, and also lets the script work on a fresh database by itself.
-- placehold.co PNG links are temporary catalogue images.
INSERT INTO public.category (name, image)
VALUES
  ('Stationery', 'https://raw.githubusercontent.com/nipun172006/ReactNative/bfebd015edb87dae1159540168a34fce78216ae3/CampusStore/assets/stationery.jpg'),
  ('Quick Snacks', 'https://raw.githubusercontent.com/nipun172006/ReactNative/bfebd015edb87dae1159540168a34fce78216ae3/CampusStore/assets/snacks.jpg'),
  ('Study Gear', 'https://raw.githubusercontent.com/nipun172006/ReactNative/bfebd015edb87dae1159540168a34fce78216ae3/CampusStore/assets/study-gear.jpg'),
  ('Bottles', 'https://raw.githubusercontent.com/nipun172006/ReactNative/bfebd015edb87dae1159540168a34fce78216ae3/CampusStore/assets/bottles.jpg'),
  ('Hostel Essentials', 'https://raw.githubusercontent.com/nipun172006/ReactNative/bfebd015edb87dae1159540168a34fce78216ae3/CampusStore/assets/hostel.jpg'),
  ('Campus Merch', 'https://placehold.co/300x300/png?text=Campus+Merch')
ON CONFLICT (name) DO NOTHING;

INSERT INTO public.products (name, category_id, quantity, price, image)
SELECT item.name, category.id, item.quantity, item.price, item.image
FROM (VALUES
  ('Stationery', 'A5 Ruled Notebook', '200 pages', 89, 'https://placehold.co/300x300/png?text=A5+Ruled+Notebook'),
  ('Stationery', 'Blue Gel Pen Pack', 'Pack of 5', 60, 'https://raw.githubusercontent.com/nipun172006/ReactNative/bfebd015edb87dae1159540168a34fce78216ae3/CampusStore/assets/pen-pack.jpg'),
  ('Stationery', 'Sticky Note Set', '3 pads', 49, 'https://placehold.co/300x300/png?text=Sticky+Note+Set'),
  ('Quick Snacks', 'Chocolate Energy Bar', '40 g', 45, 'https://raw.githubusercontent.com/nipun172006/ReactNative/bfebd015edb87dae1159540168a34fce78216ae3/CampusStore/assets/energy-bar.jpg'),
  ('Quick Snacks', 'Roasted Trail Mix', '100 g', 75, 'https://raw.githubusercontent.com/nipun172006/ReactNative/bfebd015edb87dae1159540168a34fce78216ae3/CampusStore/assets/trail-mix.jpg'),
  ('Quick Snacks', 'Masala Makhana', '50 g', 55, 'https://placehold.co/300x300/png?text=Masala+Makhana'),
  ('Study Gear', 'Foldable Laptop Stand', '1 piece', 599, 'https://raw.githubusercontent.com/nipun172006/ReactNative/bfebd015edb87dae1159540168a34fce78216ae3/CampusStore/assets/laptop-stand.jpg'),
  ('Study Gear', 'USB Study Lamp', '1 piece', 349, 'https://raw.githubusercontent.com/nipun172006/ReactNative/bfebd015edb87dae1159540168a34fce78216ae3/CampusStore/assets/desk-lamp.jpg'),
  ('Study Gear', 'USB-C Charging Cable', '1 m', 199, 'https://placehold.co/300x300/png?text=USB-C+Charging+Cable'),
  ('Bottles', 'Stainless Steel Bottle', '750 ml', 399, 'https://raw.githubusercontent.com/nipun172006/ReactNative/bfebd015edb87dae1159540168a34fce78216ae3/CampusStore/assets/steel-bottle.jpg'),
  ('Bottles', 'Campus Sports Sipper', '600 ml', 249, 'https://raw.githubusercontent.com/nipun172006/ReactNative/bfebd015edb87dae1159540168a34fce78216ae3/CampusStore/assets/sipper.jpg'),
  ('Bottles', 'Insulated Travel Mug', '350 ml', 329, 'https://placehold.co/300x300/png?text=Insulated+Travel+Mug'),
  ('Hostel Essentials', 'Laundry Bag', '30 L', 149, 'https://placehold.co/300x300/png?text=Laundry+Bag'),
  ('Hostel Essentials', 'Microfiber Towel', '60 x 120 cm', 179, 'https://placehold.co/300x300/png?text=Microfiber+Towel'),
  ('Hostel Essentials', 'Desk Organizer', '1 piece', 129, 'https://placehold.co/300x300/png?text=Desk+Organizer')
) AS item(category_name, name, quantity, price, image)
JOIN public.category AS category ON category.name = item.category_name
WHERE NOT EXISTS (
  SELECT 1
  FROM public.products AS product
  WHERE product.category_id = category.id AND product.name = item.name
);

COMMIT;
