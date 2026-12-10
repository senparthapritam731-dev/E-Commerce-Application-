import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./productsSlice";
import cartReducer from "./cartSlice";
import authOrdersReducer from "./authOrdersSlice";

const STORAGE_KEY = "rtk_ecommerce_state_v1";

function loadPersistedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw);
    return {
      cart: parsed.cart || undefined,
      authOrders: parsed.authOrders || undefined,
    };
  } catch {
    return undefined;
  }
}

const telemetryMiddleware = (storeApi) => (next) => (action) => {
  const result = next(action);
  if (action && typeof action.type === "string" && !action.type.startsWith("@@")) {
    const state = storeApi.getState();
    const cartCount = state.cart.items.reduce((sum, i) => sum + i.quantity, 0);
    if (
      action.type.startsWith("cart/") ||
      action.type.startsWith("authOrders/") ||
      action.type.startsWith("products/")
    ) {
      window.__RTK_LAST_ACTION__ = {
        type: action.type,
        cartCount,
        timestamp: new Date().toISOString(),
      };
    }
  }
  return result;
};

const persistenceMiddleware = (storeApi) => (next) => (action) => {
  const result = next(action);
  try {
    const state = storeApi.getState();
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        cart: state.cart,
        authOrders: {
          user: state.authOrders.user,
          orders: state.authOrders.orders,
          activeView: state.authOrders.activeView,
        },
      })
    );
  } catch {
    // Ignore storage quota errors
  }
  return result;
};

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    authOrders: authOrdersReducer,
  },
  preloadedState: loadPersistedState(),
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(telemetryMiddleware, persistenceMiddleware),
});
