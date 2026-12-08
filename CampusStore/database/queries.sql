-- 1. See the complete catalogue.
SELECT id, name, image
FROM public.category
ORDER BY name;

SELECT id, name, category_id, quantity, price, image
FROM public.products
ORDER BY name;

-- 2. Find products in Stationery without assuming its ID.
SELECT name, quantity, price
FROM public.products
WHERE category_id = (
  SELECT id FROM public.category WHERE name = 'Stationery'
)
ORDER BY name;

-- 3. Search by part of the name, regardless of case.
SELECT name, price
FROM public.products
WHERE name ILIKE '%nOtE%'
ORDER BY name;

-- 4. Find items below ₹100 and sort from cheapest to most expensive.
SELECT name, price
FROM public.products
WHERE price < 100
ORDER BY price, name;

SELECT name, price
FROM public.products
ORDER BY price, name;

-- 5. Show the category name for each product.
SELECT product.name AS product, category.name AS category, product.price
FROM public.products AS product
JOIN public.category AS category ON product.category_id = category.id
ORDER BY category.name, product.name;

-- 6. Count all categories, including Campus Merch with zero products.
SELECT category.name AS category, COUNT(product.id) AS product_count
FROM public.category AS category
LEFT JOIN public.products AS product ON product.category_id = category.id
GROUP BY category.id, category.name
ORDER BY category.name;

-- 7. Replace the notebook's temporary image and verify just that row.
UPDATE public.products
SET image = 'https://raw.githubusercontent.com/nipun172006/ReactNative/bfebd015edb87dae1159540168a34fce78216ae3/CampusStore/assets/notebook.jpg'
WHERE id = (
  SELECT product.id
  FROM public.products AS product
  JOIN public.category AS category ON product.category_id = category.id
  WHERE product.name = 'A5 Ruled Notebook' AND category.name = 'Stationery'
)
AND image = 'https://placehold.co/300x300/png?text=A5+Ruled+Notebook'
RETURNING id, name, image;

SELECT product.id, product.name, product.image
FROM public.products AS product
JOIN public.category AS category ON product.category_id = category.id
WHERE product.name = 'A5 Ruled Notebook' AND category.name = 'Stationery';
