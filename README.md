# E-Commerce Application

A React e-commerce storefront built with **Vite** and **Redux Toolkit** featuring Fake Store API integration with fallback catalog support, normalized product entities (`createEntityAdapter`), memoized selectors (`createSelector`), shopping cart pricing calculations, simulated authentication with protected order history, custom middleware, and `localStorage` persistence.

## Live Demo & Repository

- **Live Deployment:** [https://e-commerce-application-ten-ruby.vercel.app/](https://e-commerce-application-ten-ruby.vercel.app/)
- **GitHub Repository:** [https://github.com/senparthapritam731-dev/E-Commerce-Application-](https://github.com/senparthapritam731-dev/E-Commerce-Application-)

## Key Features

- **Redux Toolkit State Architecture**: Uses `configureStore`, `createSlice`, `createAsyncThunk` (`fetchProducts` and `placeOrderThunk`), `extraReducers` for async request states (`idle`, `loading`, `succeeded`, `failed`), `createEntityAdapter` for normalized products, and `createSelector` for memoized filtering, sorting, and cart totals.
- **Catalog Search, Category Filter & Sorting**: Search products by keyword, filter by category, sort by featured/price/rating, and inspect full product details in a modal.
- **Shopping Cart & Pricing Breakdown**: Add items, increment/decrement quantities, remove items, apply promo codes (`SAVE10` or `VIP20`), and calculate subtotal, discounts, 8% tax, and final total.
- **Simulated Authentication, Protected View & Checkout**: Sign in or out, access the protected **Orders & Account** view, complete checkout to generate an order confirmation, and browse order history.
- **Custom Middleware & Persistence**: Includes custom action telemetry and `localStorage` persistence middleware (`rtk_ecommerce_state_v1`) to preserve cart items, promo state, session data, and orders across refreshes.

## Project Structure

```text
src/
├── components/
│   ├── CartCheckoutPanel.jsx
│   ├── ProductCard.jsx
│   └── ProductModal.jsx
├── data/
│   └── fallbackProducts.js
├── store/
│   ├── authOrdersSlice.js
│   ├── cartSlice.js
│   ├── productsSlice.js
│   └── store.js
├── App.jsx
├── index.css
└── main.jsx
