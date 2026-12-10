import { createAsyncThunk, createEntityAdapter, createSelector, createSlice } from "@reduxjs/toolkit";
import { FALLBACK_PRODUCTS } from "../data/fallbackProducts";

export const productsAdapter = createEntityAdapter({
  selectId: (product) => product.id,
  sortComparer: (a, b) => a.id - b.id,
});

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch("https://fakestoreapi.com/products");
      if (!response.ok) {
        throw new Error(`Fake Store API returned status ${response.status}`);
      }
      const data = await response.json();
      if (!Array.isArray(data) || data.length === 0) {
        throw new Error("Empty product list returned");
      }
      return { items: data, source: "Fake Store API" };
    } catch (err) {
      return rejectWithValue({
        message: err?.message || "Failed to reach Fake Store API",
        fallbackItems: FALLBACK_PRODUCTS,
      });
    }
  }
);

const initialState = productsAdapter.getInitialState({
  status: "idle",
  error: null,
  source: "Fallback Catalog",
  searchQuery: "",
  selectedCategory: "all",
  sortBy: "default",
  selectedProductId: null,
});

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
    },
    setSelectedCategory(state, action) {
      state.selectedCategory = action.payload;
    },
    setSortBy(state, action) {
      state.sortBy = action.payload;
    },
    setSelectedProductId(state, action) {
      state.selectedProductId = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.error = null;
        state.source = action.payload.source;
        productsAdapter.setAll(state, action.payload.items);
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        const payload = action.payload || {};
        state.error = payload.message || "Could not load external products";
        state.source = "Offline Fallback Catalog";
        productsAdapter.setAll(state, payload.fallbackItems || FALLBACK_PRODUCTS);
      });
  },
});

export const {
  setSearchQuery,
  setSelectedCategory,
  setSortBy,
  setSelectedProductId,
} = productsSlice.actions;

const { selectAll: selectAllProducts, selectById: selectProductById } =
  productsAdapter.getSelectors((state) => state.products);

export const selectProductsState = (state) => state.products;

export const selectCategories = createSelector([selectAllProducts], (products) => {
  const unique = Array.from(new Set(products.map((p) => p.category).filter(Boolean)));
  return ["all", ...unique];
});

export const selectFilteredProducts = createSelector(
  [
    selectAllProducts,
    (state) => state.products.searchQuery,
    (state) => state.products.selectedCategory,
    (state) => state.products.sortBy,
  ],
  (products, query, category, sortBy) => {
    const q = query.trim().toLowerCase();
    const filtered = products.filter((item) => {
      const matchesCategory = category === "all" || item.category === category;
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });

    const sorted = [...filtered];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => Number(b.price) - Number(a.price));
    } else if (sortBy === "rating-desc") {
      sorted.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
    }
    return sorted;
  }
);

export const selectSelectedProduct = createSelector(
  [selectAllProducts, (state) => state.products.selectedProductId],
  (products, id) => (id == null ? null : products.find((p) => p.id === id) || null)
);

export { selectProductById };
export default productsSlice.reducer;
