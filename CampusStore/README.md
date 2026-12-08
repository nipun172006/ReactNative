# CampusStore

CampusStore is a React Native app for browsing useful items at Scaler School
of Technology. The Home screen previews search terms, and both tabs let
students open a category and browse its products.

## Screenshots

Captured on an iPhone in Expo Go.

| Home | Stationery |
| --- | --- |
| <img src="screenshots/home.webp" alt="CampusStore home on iPhone" width="280"> | <img src="screenshots/stationery.webp" alt="Stationery product grid on iPhone" width="280"> |

## Run locally

```bash
npm install
npx expo start
```

Open the app using Expo Go or an iOS/Android simulator.

## Navigation

The app opens on the Home tab. Tapping a category on either tab opens the
category screen. The same screen is reused for every category using its ID.

```text
Home or Explore -> Category products -> Back
```

## Project structure

```text
assets/          Bundled catalog images
database/        PostgreSQL schema and verification
screenshots/     iPhone captures
src/
  theme.ts
  app/
    _layout.tsx
    (tabs)/
      _layout.tsx
      index.tsx
      explore.tsx
    category/
      [id].tsx
  components/
    AppTabs.tsx
    AppTabs.web.tsx
    CategoryCard.tsx
    ProductCard.tsx
  data/
    categories.ts
    images.ts
    products.ts
```

## TypeScript models

- `Category` stores an ID, name and image.
- `Product` stores an ID, category ID, name, price, quantity and image.
- `categoryId` connects each product to the correct category.

## Assignment 6 · Database

`public.category` and `public.products` have a one-to-many relationship. A
category can have zero or more products, and each product belongs to exactly
one category through `products.category_id → category.id`. PostgreSQL
generates both IDs. The foreign key blocks deleting a category that still has
products. Prices are numeric and must be nonnegative.

1. Create a CampusStore development project in Supabase. Enable the Data API,
   leave automatic table exposure off, and enable automatic RLS if offered.
2. In SQL Editor, run [schema.sql](database/schema.sql) once on the new
   database. This creates both tables and enables row-level security (RLS).
3. In Table Editor, check the two tables and their relationship. Run
   [verify.sql](database/verify.sql) in SQL Editor to verify their columns and
   that RLS is enabled on both.

Client roles receive no table access at this milestone. Expo still uses its
local catalogue, so the variables in [.env.example](.env.example) can stay
empty. The app does not need a database password or a secret key.

For the price check, run this separately in SQL Editor. PostgreSQL should
reject it because of the price constraint. The temporary category is rolled
back with the rejected statement.

```sql
WITH test_category AS (
  INSERT INTO public.category (name, image)
  VALUES ('A6 temporary category', 'https://example.com/category.png')
  RETURNING id
)
INSERT INTO public.products (name, category_id, quantity, price, image)
SELECT 'A6 test notebook', id, '1 notebook', -1, 'https://example.com/item.png'
FROM test_category;
```

For the foreign-key check, use an ID that is absent from the development
database. On a fresh database, the following insert is rejected.

```sql
BEGIN;
INSERT INTO public.products (name, category_id, quantity, price, image)
VALUES ('A6 test notebook', -1, '1 notebook', 50, 'https://example.com/item.png');
ROLLBACK;
```

### Database test results

| Check | Result in Supabase |
| --- | --- |
| Row-level security | Enabled on `category` and `products` |
| Price of −1 | Rejected with `23514` (`products_price_check`) |
| Missing category ID | Rejected with `23503` (`products_category_id_fkey`) |
| Data API | Enabled, with automatic table exposure off |
| Rows after testing | Both tables empty and ready for seeding |

[RLS screenshot](screenshots/assignment-6-rls.jpg) ·
[Foreign-key screenshot](screenshots/assignment-6-foreign-key.jpg) ·
[36-second database demo](database/assignment-6-demo.mp4)

## Assignment 7 · Campus catalogue

The Supabase catalogue keeps the original five categories and eight products
from Expo and adds seven products. Campus Merch is an extra category with no
products so the count query can show a zero.

1. In Supabase Table Editor, insert one `category` row named **Stationery**.
   Use the Stationery image URL in [seed.sql](database/seed.sql) and leave
   `id` and `created_at` to their defaults. This is the manual insert.
2. Run [seed.sql](database/seed.sql) in SQL Editor. It skips the existing
   Stationery row and matches product rows to category names to get their
   generated IDs. It also skips products already present in the same category
   under the same name. On a fresh database, the seed can run by itself.
3. Run the sections of [queries.sql](database/queries.sql) one at a time.
   The last section replaces the notebook's temporary image and selects the
   same row to verify the change.

The JPEG links point to the existing project artwork. The `placehold.co` PNG
links are temporary images. Expo continues to use its bundled catalogue.

| Query | Result in Supabase |
| --- | --- |
| List categories and products | 6 categories and 15 distinct products |
| Filter to Stationery | A5 Ruled Notebook, Blue Gel Pen Pack and Sticky Note Set |
| Search with `ILIKE '%nOtE%'` | A5 Ruled Notebook and Sticky Note Set |
| Prices under ₹100 | Six results in order at ₹45, ₹49, ₹55, ₹60, ₹75 and ₹89 |
| Sort the full catalogue by price | 15 products, from ₹45 to ₹599 |
| Join products to categories | All 15 products matched a category |
| Count with a left join | Three products in each stocked category and zero in Campus Merch |
| Update and verify the notebook image | Exactly one row changed to `notebook.jpg` |

[Manual insert screenshot](screenshots/assignment-7-manual-insert.jpg) ·
[Product count screenshot](screenshots/assignment-7-counts.jpg) ·
[36-second catalogue demo](database/assignment-7-demo.mp4)

## Test scenarios

1. Type in Home search and check the search preview and Clear button.
2. Open each category and check that only its products are displayed.
3. Tap ADD and check that the alert contains the correct product name.
4. Open Hostel Essentials and check the empty-category message.
5. Open an unknown category ID and check the Category not found screen.
6. Use Back and both tabs to confirm navigation still works.
