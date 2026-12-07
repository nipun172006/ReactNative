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

## Test scenarios

1. Type in Home search and check the search preview and Clear button.
2. Open each category and check that only its products are displayed.
3. Tap ADD and check that the alert contains the correct product name.
4. Open Hostel Essentials and check the empty-category message.
5. Open an unknown category ID and check the Category not found screen.
6. Use Back and both tabs to confirm navigation still works.
