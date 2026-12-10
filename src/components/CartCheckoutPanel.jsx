import { useState } from "react";

export default function CartCheckoutPanel({
  items,
  summary,
  promoCode,
  promoMessage,
  user,
  checkoutStatus,
  checkoutMessage,
  latestOrder,
  onUpdateQty,
  onRemoveItem,
  onApplyPromo,
  onPlaceOrder,
  onDismissOrder,
  onQuickLogin,
}) {
  const [promoInput, setPromoInput] = useState(promoCode || "");
  const [customerName, setCustomerName] = useState(user?.name || "");
  const [shippingAddress, setShippingAddress] = useState("221B Baker Street, Kolkata");

  const handlePromoSubmit = (e) => {
    e.preventDefault();
    onApplyPromo(promoInput);
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    onPlaceOrder({
      customerName: customerName || user?.name || "Guest Shopper",
      shippingAddress,
    });
  };

  return (
    <div className="glass-card" style={{ padding: "1.35rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", marginBottom: "0.85rem" }}>
        <h2 style={{ margin: 0, fontSize: "1.2rem" }}>Shopping Cart ({summary.itemCount})</h2>
        <span className="badge positive">Persisted</span>
      </div>

      {latestOrder && (
        <div
          style={{
            background: "rgba(16, 185, 129, 0.14)",
            border: "1px solid rgba(16, 185, 129, 0.35)",
            borderRadius: "12px",
            padding: "0.9rem",
            marginBottom: "1rem",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
            <strong style={{ color: "#6ee7b7" }}>Order Confirmed: {latestOrder.orderId}</strong>
            <button type="button" className="secondary" onClick={onDismissOrder} style={{ padding: "0.25rem 0.6rem", fontSize: "0.8rem" }}>
              Dismiss
            </button>
          </div>
          <div style={{ fontSize: "0.86rem", color: "#d1fae5", marginTop: "0.3rem" }}>
            Total paid: <strong>${Number(latestOrder.summary.total).toFixed(2)}</strong> • Ship to: {latestOrder.shippingAddress}
          </div>
        </div>
      )}

      {items.length === 0 ? (
        <p style={{ color: "#94a3b8", fontSize: "0.9rem", margin: "0.5rem 0 1rem" }}>
          Your cart is empty. Add products from the catalog to calculate totals and checkout.
        </p>
      ) : (
        <div style={{ display: "grid", gap: "0.7rem", marginBottom: "1rem" }}>
          {items.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "0.6rem",
                padding: "0.65rem 0.75rem",
                borderRadius: "12px",
                background: "rgba(2, 6, 23, 0.45)",
                border: "1px solid rgba(148, 163, 184, 0.12)",
                flexWrap: "wrap",
              }}
            >
              <div style={{ minWidth: "130px", flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>
                  {item.title.length > 34 ? `${item.title.slice(0, 34)}...` : item.title}
                </div>
                <div style={{ color: "#94a3b8", fontSize: "0.8rem" }}>
                  ${Number(item.price).toFixed(2)} each
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                <button
                  type="button"
                  className="secondary"
                  onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                  style={{ padding: "0.25rem 0.55rem" }}
                >
                  -
                </button>
                <span style={{ minWidth: "24px", textAlign: "center", fontWeight: 700 }}>{item.quantity}</span>
                <button
                  type="button"
                  className="secondary"
                  onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                  style={{ padding: "0.25rem 0.55rem" }}
                >
                  +
                </button>
                <button
                  type="button"
                  className="danger"
                  onClick={() => onRemoveItem(item.id)}
                  style={{ padding: "0.25rem 0.55rem", fontSize: "0.8rem" }}
                >
                  ×
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <form onSubmit={handlePromoSubmit} style={{ display: "flex", gap: "0.5rem", marginBottom: "0.45rem" }}>
        <input
          type="text"
          value={promoInput}
          onChange={(e) => setPromoInput(e.target.value)}
          placeholder="Promo code (SAVE10 or VIP20)"
          style={{ flex: 1, padding: "0.45rem 0.7rem", fontSize: "0.86rem" }}
        />
        <button type="submit" className="secondary" style={{ padding: "0.45rem 0.8rem", fontSize: "0.86rem" }}>
          Apply
        </button>
      </form>
      {promoMessage && (
        <div style={{ color: "#c7d2fe", fontSize: "0.8rem", marginBottom: "0.85rem" }}>{promoMessage}</div>
      )}

      <div
        style={{
          borderTop: "1px solid rgba(148, 163, 184, 0.15)",
          paddingTop: "0.85rem",
          display: "grid",
          gap: "0.35rem",
          fontSize: "0.9rem",
          marginBottom: "1rem",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", color: "#cbd5e1" }}>
          <span>Subtotal</span>
          <span>${summary.subtotal.toFixed(2)}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", color: "#6ee7b7" }}>
          <span>Discount ({summary.discountPercent}%)</span>
          <span>-${summary.discountAmount.toFixed(2)}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", color: "#94a3b8" }}>
          <span>Tax (8%)</span>
          <span>${summary.taxAmount.toFixed(2)}</span>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontWeight: 800,
            fontSize: "1.12rem",
            color: "#ffffff",
            paddingTop: "0.35rem",
            borderTop: "1px dashed rgba(148, 163, 184, 0.2)",
          }}
        >
          <span>Total</span>
          <span>${summary.total.toFixed(2)}</span>
        </div>
      </div>

      {!user ? (
        <div
          style={{
            background: "rgba(99, 102, 241, 0.12)",
            border: "1px solid rgba(129, 140, 248, 0.3)",
            borderRadius: "12px",
            padding: "0.85rem",
          }}
        >
          <div style={{ fontSize: "0.86rem", color: "#e2e8f0", marginBottom: "0.55rem" }}>
            Sign in to complete checkout and save orders to your account history.
          </div>
          <button type="button" onClick={() => onQuickLogin({ name: "Demo Shopper", email: "shopper@store.dev" })}>
            Sign In to Checkout
          </button>
        </div>
      ) : (
        <form onSubmit={handleCheckoutSubmit} style={{ display: "grid", gap: "0.6rem" }}>
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Recipient name"
            style={{ padding: "0.48rem 0.7rem", fontSize: "0.88rem" }}
          />
          <input
            type="text"
            value={shippingAddress}
            onChange={(e) => setShippingAddress(e.target.value)}
            placeholder="Shipping address"
            style={{ padding: "0.48rem 0.7rem", fontSize: "0.88rem" }}
          />
          <button type="submit" disabled={items.length === 0 || checkoutStatus === "loading"}>
            {checkoutStatus === "loading" ? "Placing Order..." : `Checkout ($${summary.total.toFixed(2)})`}
          </button>
        </form>
      )}

      {checkoutMessage && !latestOrder && (
        <div style={{ color: "#fde047", fontSize: "0.82rem", marginTop: "0.55rem" }}>{checkoutMessage}</div>
      )}
    </div>
  );
}
