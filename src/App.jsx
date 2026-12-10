import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProducts,
  selectCategories,
  selectFilteredProducts,
  selectProductsState,
  selectSelectedProduct,
  setSearchQuery,
  setSelectedCategory,
  setSelectedProductId,
  setSortBy,
} from "./store/productsSlice";
import {
  addToCart,
  applyPromoCode,
  clearCart,
  removeFromCart,
  selectCartItems,
  selectCartPromo,
  selectCartSummary,
  updateQuantity,
} from "./store/cartSlice";
import {
  dismissLatestOrder,
  loginDemoUser,
  logoutUser,
  placeOrderThunk,
  setActiveView,
} from "./store/authOrdersSlice";
import ProductCard from "./components/ProductCard";
import ProductModal from "./components/ProductModal";
import CartCheckoutPanel from "./components/CartCheckoutPanel";

export default function App() {
  const dispatch = useDispatch();
  const { status, error, source, searchQuery, selectedCategory, sortBy } =
    useSelector(selectProductsState);
  const categories = useSelector(selectCategories);
  const filteredProducts = useSelector(selectFilteredProducts);
  const selectedProduct = useSelector(selectSelectedProduct);

  const cartItems = useSelector(selectCartItems);
  const cartSummary = useSelector(selectCartSummary);
  const { promoCode, promoMessage } = useSelector(selectCartPromo);

  const { user, authError, activeView, orders, latestOrder, checkoutStatus, checkoutMessage } =
    useSelector((state) => state.authOrders);

  const [loginEmail, setLoginEmail] = useState("shopper@store.dev");
  const [loginName, setLoginName] = useState("Demo Shopper");

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    dispatch(loginDemoUser({ name: loginName, email: loginEmail }));
  };

  const handlePlaceOrder = async ({ customerName, shippingAddress }) => {
    const result = await dispatch(
      placeOrderThunk({
        customerName,
        shippingAddress,
        summary: cartSummary,
        items: cartItems,
      })
    );
    if (placeOrderThunk.fulfilled.match(result)) {
      dispatch(clearCart());
    }
  };

  return (
    <div className="page-wrap">
      <div
        className="glass-card"
        style={{ position: "relative", overflow: "hidden", padding: "1.75rem", marginBottom: "1.5rem" }}
      >
        <svg
          viewBox="0 0 400 200"
          style={{ position: "absolute", right: "-25px", top: "-20px", width: "260px", height: "150px", opacity: 0.24, pointerEvents: "none" }}
        >
          <circle cx="295" cy="70" r="70" fill="#6366f1" />
          <circle cx="225" cy="115" r="50" fill="#ec4899" />
          <rect x="265" y="25" width="80" height="80" rx="20" fill="#38bdf8" />
        </svg>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
          <div>
            <span className="badge">Redux Toolkit Storefront</span>
            <h1 style={{ margin: "0.4rem 0 0.25rem", fontSize: "2rem" }}>E-Commerce Application</h1>
            <p style={{ margin: 0, color: "#cbd5e1" }}>
              Browse products, filter and sort catalogs, manage your cart, and track orders with Redux Toolkit.
            </p>
          </div>

          <div style={{ display: "flex", gap: "0.55rem", alignItems: "center", flexWrap: "wrap" }}>
            <button
              type="button"
              className={activeView === "shop" ? "" : "secondary"}
              onClick={() => dispatch(setActiveView("shop"))}
            >
              Storefront
            </button>
            <button
              type="button"
              className={activeView === "account" ? "" : "secondary"}
              onClick={() => dispatch(setActiveView("account"))}
            >
              Orders & Account ({orders.length})
            </button>
            <button
              type="button"
              className="secondary"
              onClick={() => dispatch(fetchProducts())}
              disabled={status === "loading"}
            >
              {status === "loading" ? "Syncing..." : "Refresh API"}
            </button>
          </div>
        </div>
      </div>

      <div
        className="glass-card"
        style={{
          padding: "1rem 1.25rem",
          marginBottom: "1.5rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "1rem",
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", gap: "0.6rem", alignItems: "center", flexWrap: "wrap" }}>
          <span className={`badge ${status === "succeeded" ? "positive" : status === "failed" ? "warning" : ""}`}>
            {status.toUpperCase()}
          </span>
          <span style={{ color: "#cbd5e1", fontSize: "0.88rem" }}>Catalog source: <strong>{source}</strong></span>
          {error && <span style={{ color: "#fde047", fontSize: "0.84rem" }}>({error})</span>}
        </div>

        {user ? (
          <div style={{ display: "flex", gap: "0.65rem", alignItems: "center", flexWrap: "wrap" }}>
            <span style={{ fontSize: "0.88rem", color: "#e2e8f0" }}>
              Signed in as <strong>{user.name}</strong> ({user.email})
            </span>
            <button type="button" className="secondary" onClick={() => dispatch(logoutUser())}>
              Logout
            </button>
          </div>
        ) : (
          <form onSubmit={handleLoginSubmit} style={{ display: "flex", gap: "0.5rem", alignItems: "center", flexWrap: "wrap" }}>
            <input
              type="text"
              value={loginName}
              onChange={(e) => setLoginName(e.target.value)}
              placeholder="Your name"
              style={{ width: "145px", padding: "0.42rem 0.65rem", fontSize: "0.85rem" }}
            />
            <input
              type="email"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              placeholder="Email"
              style={{ width: "180px", padding: "0.42rem 0.65rem", fontSize: "0.85rem" }}
            />
            <button type="submit" style={{ padding: "0.45rem 0.85rem", fontSize: "0.85rem" }}>
              Login
            </button>
          </form>
        )}
      </div>

      {authError && (
        <div
          className="glass-card"
          style={{
            padding: "0.9rem 1.2rem",
            marginBottom: "1.25rem",
            borderColor: "rgba(250, 204, 21, 0.45)",
            color: "#fde047",
            fontSize: "0.9rem",
          }}
        >
          {authError}
        </div>
      )}

      {activeView === "account" && user ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.25rem" }}>
          <div className="glass-card" style={{ padding: "1.4rem" }}>
            <span className="badge positive">Authenticated Session</span>
            <h2 style={{ margin: "0.55rem 0 0.3rem" }}>{user.name}</h2>
            <p style={{ margin: "0 0 0.85rem", color: "#94a3b8", fontSize: "0.9rem" }}>{user.email}</p>
            <div style={{ fontSize: "0.88rem", color: "#cbd5e1", display: "grid", gap: "0.35rem" }}>
              <div><strong>Role:</strong> {user.role}</div>
              <div><strong>Session Started:</strong> {user.signedInAt}</div>
              <div><strong>Total Orders Placed:</strong> {orders.length}</div>
            </div>
          </div>

          <div className="glass-card" style={{ padding: "1.4rem", gridColumn: "span 2" }}>
            <h2 style={{ margin: "0 0 0.9rem", fontSize: "1.2rem" }}>Order History</h2>
            {orders.length === 0 ? (
              <p style={{ color: "#94a3b8", margin: 0 }}>
                No orders placed yet. Switch to Storefront, add items to your cart, and complete checkout.
              </p>
            ) : (
              <div style={{ display: "grid", gap: "0.8rem" }}>
                {orders.map((ord) => (
                  <div
                    key={ord.orderId}
                    style={{
                      padding: "0.9rem 1rem",
                      borderRadius: "12px",
                      background: "rgba(2, 6, 23, 0.45)",
                      border: "1px solid rgba(148, 163, 184, 0.14)",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "0.75rem",
                      flexWrap: "wrap",
                    }}
                  >
                    <div>
                      <strong>{ord.orderId}</strong> • <span className="badge positive">{ord.status}</span>
                      <div style={{ color: "#94a3b8", fontSize: "0.84rem", marginTop: "0.25rem" }}>
                        {ord.placedAt} • {ord.items.reduce((s, i) => s + i.quantity, 0)} item(s) • {ord.shippingAddress}
                      </div>
                    </div>
                    <div style={{ fontWeight: 800, fontSize: "1.1rem", color: "#c7d2fe" }}>
                      ${Number(ord.summary.total).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) 340px",
            gap: "1.35rem",
            alignItems: "start",
          }}
        >
          <div>
            <div
              className="glass-card"
              style={{
                padding: "1.1rem",
                marginBottom: "1.25rem",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))",
                gap: "0.75rem",
              }}
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                placeholder="Search products..."
              />

              <select
                value={selectedCategory}
                onChange={(e) => dispatch(setSelectedCategory(e.target.value))}
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === "all" ? "All Categories" : cat}
                  </option>
                ))}
              </select>

              <select value={sortBy} onChange={(e) => dispatch(setSortBy(e.target.value))}>
                <option value="default">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Top Rated</option>
              </select>
            </div>

            {status === "loading" && filteredProducts.length === 0 ? (
              <div className="glass-card" style={{ padding: "1.75rem" }}>
                <p style={{ margin: 0, color: "#cbd5e1" }}>Loading products from Fake Store API...</p>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="glass-card" style={{ padding: "1.75rem" }}>
                <p style={{ margin: 0, color: "#94a3b8" }}>
                  No products match your search or category filter.
                </p>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(235px, 1fr))", gap: "1.1rem" }}>
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={(item) => dispatch(addToCart(item))}
                    onInspect={(id) => dispatch(setSelectedProductId(id))}
                  />
                ))}
              </div>
            )}
          </div>

          <CartCheckoutPanel
            items={cartItems}
            summary={cartSummary}
            promoCode={promoCode}
            promoMessage={promoMessage}
            user={user}
            checkoutStatus={checkoutStatus}
            checkoutMessage={checkoutMessage}
            latestOrder={latestOrder}
            onUpdateQty={(id, quantity) => dispatch(updateQuantity({ id, quantity }))}
            onRemoveItem={(id) => dispatch(removeFromCart(id))}
            onApplyPromo={(code) => dispatch(applyPromoCode(code))}
            onPlaceOrder={handlePlaceOrder}
            onDismissOrder={() => dispatch(dismissLatestOrder())}
            onQuickLogin={(creds) => dispatch(loginDemoUser(creds))}
          />
        </div>
      )}

      <ProductModal
        product={selectedProduct}
        onClose={() => dispatch(setSelectedProductId(null))}
        onAddToCart={(item) => dispatch(addToCart(item))}
      />
    </div>
  );
}
