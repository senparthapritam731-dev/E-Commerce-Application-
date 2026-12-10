import { createSelector, createSlice } from "@reduxjs/toolkit";

export const TAX_RATE = 0.08;

const initialState = {
  items: [],
  promoCode: "",
  discountPercent: 0,
  promoMessage: "",
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      const existing = state.items.find((entry) => entry.id === product.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({
          id: product.id,
          title: product.title,
          price: Number(product.price) || 0,
          category: product.category || "general",
          image: product.image || "",
          quantity: 1,
        });
      }
    },
    updateQuantity(state, action) {
      const { id, quantity } = action.payload;
      const item = state.items.find((entry) => entry.id === id);
      if (!item) return;
      if (quantity <= 0) {
        state.items = state.items.filter((entry) => entry.id !== id);
      } else {
        item.quantity = quantity;
      }
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((entry) => entry.id !== action.payload);
    },
    applyPromoCode(state, action) {
      const normalized = (action.payload || "").trim().toUpperCase();
      state.promoCode = normalized;
      if (normalized === "SAVE10") {
        state.discountPercent = 10;
        state.promoMessage = "10% discount applied (SAVE10).";
      } else if (normalized === "VIP20") {
        state.discountPercent = 20;
        state.promoMessage = "20% discount applied (VIP20).";
      } else if (!normalized) {
        state.discountPercent = 0;
        state.promoMessage = "";
      } else {
        state.discountPercent = 0;
        state.promoMessage = "Try SAVE10 (10% off) or VIP20 (20% off).";
      }
    },
    clearCart(state) {
      state.items = [];
      state.promoCode = "";
      state.discountPercent = 0;
      state.promoMessage = "";
    },
  },
});

export const {
  addToCart,
  updateQuantity,
  removeFromCart,
  applyPromoCode,
  clearCart,
} = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;
export const selectCartPromo = (state) => ({
  promoCode: state.cart.promoCode,
  discountPercent: state.cart.discountPercent,
  promoMessage: state.cart.promoMessage,
});

export const selectCartSummary = createSelector(
  [selectCartItems, (state) => state.cart.discountPercent],
  (items, discountPercent) => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
    const discountAmount = subtotal * (discountPercent / 100);
    const taxableAmount = Math.max(0, subtotal - discountAmount);
    const taxAmount = taxableAmount * TAX_RATE;
    const total = taxableAmount + taxAmount;

    return {
      itemCount,
      subtotal: Number(subtotal.toFixed(2)),
      discountPercent,
      discountAmount: Number(discountAmount.toFixed(2)),
      taxAmount: Number(taxAmount.toFixed(2)),
      total: Number(total.toFixed(2)),
    };
  }
);

export default cartSlice.reducer;
