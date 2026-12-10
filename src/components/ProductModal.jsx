export default function ProductModal({ product, onClose, onAddToCart }) {
  if (!product) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(2, 6, 23, 0.78)",
        backdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.25rem",
        zIndex: 50,
      }}
    >
      <div
        className="glass-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: "660px",
          width: "100%",
          padding: "1.65rem",
          display: "grid",
          gridTemplateColumns: product.image ? "repeat(auto-fit, minmax(190px, 1fr))" : "1fr",
          gap: "1.3rem",
          alignItems: "center",
        }}
      >
        {product.image && (
          <div
            style={{
              background: "rgba(255, 255, 255, 0.05)",
              borderRadius: "12px",
              padding: "1rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "220px",
            }}
          >
            <img
              src={product.image}
              alt={product.title}
              style={{ maxHeight: "240px", maxWidth: "100%", objectFit: "contain" }}
            />
          </div>
        )}

        <div>
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", flexWrap: "wrap", marginBottom: "0.55rem" }}>
            <span className="badge">{product.category}</span>
            {product.rating?.rate != null && (
              <span className="badge warning">★ {product.rating.rate} ({product.rating.count || 0})</span>
            )}
          </div>

          <h2 style={{ margin: "0 0 0.5rem", fontSize: "1.35rem" }}>{product.title}</h2>
          <div style={{ fontSize: "1.45rem", fontWeight: 800, color: "#c7d2fe", marginBottom: "0.75rem" }}>
            ${Number(product.price).toFixed(2)}
          </div>
          <p style={{ color: "#cbd5e1", margin: "0 0 1.2rem", fontSize: "0.92rem" }}>
            {product.description}
          </p>

          <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
            >
              Add to Cart
            </button>
            <button type="button" className="secondary" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
