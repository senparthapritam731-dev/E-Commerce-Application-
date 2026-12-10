import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  authError: null,
  activeView: "shop",
  orders: [],
  latestOrder: null,
  checkoutStatus: "idle",
  checkoutMessage: "",
};

export const placeOrderThunk = createAsyncThunk(
  "authOrders/placeOrder",
  async ({ customerName, shippingAddress, summary, items }, { getState, rejectWithValue }) => {
    const { authOrders } = getState();
    if (!authOrders.user) {
      return rejectWithValue("Please sign in before completing checkout.");
    }
    if (!items || items.length === 0) {
      return rejectWithValue("Your cart is empty.");
    }

    await new Promise((resolve) => setTimeout(resolve, 350));

    return {
      orderId: `ORD-${Math.floor(10000 + Math.random() * 90000)}`,
      placedAt: new Date().toLocaleString(),
      customerName: customerName.trim() || authOrders.user.name,
      shippingAddress: shippingAddress.trim() || "221B Baker Street, Kolkata",
      userEmail: authOrders.user.email,
      items,
      summary,
      status: "Confirmed",
    };
  }
);

const authOrdersSlice = createSlice({
  name: "authOrders",
  initialState,
  reducers: {
    loginDemoUser(state, action) {
      const { name, email } = action.payload || {};
      const cleanEmail = (email || "shopper@store.dev").trim();
      const cleanName =
        (name || "").trim() ||
        cleanEmail.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

      state.user = {
        name: cleanName,
        email: cleanEmail,
        role: "Member",
        signedInAt: new Date().toLocaleTimeString(),
      };
      state.authError = null;
    },
    logoutUser(state) {
      state.user = null;
      state.authError = null;
      if (state.activeView === "account") {
        state.activeView = "shop";
      }
    },
    setActiveView(state, action) {
      if (action.payload === "account" && !state.user) {
        state.authError = "Protected route: sign in to view your account profile and order history.";
        state.activeView = "shop";
        return;
      }
      state.authError = null;
      state.activeView = action.payload;
    },
    dismissLatestOrder(state) {
      state.latestOrder = null;
      state.checkoutStatus = "idle";
      state.checkoutMessage = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(placeOrderThunk.pending, (state) => {
        state.checkoutStatus = "loading";
        state.checkoutMessage = "Processing your order...";
      })
      .addCase(placeOrderThunk.fulfilled, (state, action) => {
        state.checkoutStatus = "succeeded";
        state.checkoutMessage = `Order ${action.payload.orderId} confirmed!`;
        state.latestOrder = action.payload;
        state.orders.unshift(action.payload);
      })
      .addCase(placeOrderThunk.rejected, (state, action) => {
        state.checkoutStatus = "failed";
        state.checkoutMessage = action.payload || "Checkout could not be completed.";
      });
  },
});

export const {
  loginDemoUser,
  logoutUser,
  setActiveView,
  dismissLatestOrder,
} = authOrdersSlice.actions;

export default authOrdersSlice.reducer;
