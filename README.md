# ShopFlow — Modern E-Commerce Frontend

A responsive e-commerce web app built with React, React Router, and the [DummyJSON](https://dummyjson.com/) products API.

## Features

- Home, Products, Product Detail, Cart, and Checkout pages
- Live API integration with loading and error states
- Search, category filtering, and sorting
- Cart with quantity controls, persisted to `localStorage`
- Dark/light mode toggle
- Pagination on the products grid
- Client-side form validation on checkout
- Custom 404 page
- Fully responsive (mobile, tablet, desktop)

## Tech stack

- React 18 + Vite
- React Router v6
- Tailwind CSS
- Context API for cart and theme state

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
├── components/   # Reusable UI (Navbar, Footer, ProductCard, etc.)
├── pages/        # Route-level pages
├── hooks/        # useProducts, useProduct
├── services/     # API layer (fetch calls to DummyJSON)
├── context/      # CartContext, ThemeContext
└── App.jsx       # Routes + layout
```

## API

Product data comes from [DummyJSON](https://dummyjson.com/docs/products) — no API key required.

## Deployment

This project is ready to deploy to Vercel or Netlify:

```bash
npm run build
```

Then deploy the `dist/` folder, or connect the GitHub repo directly for automatic deploys.
