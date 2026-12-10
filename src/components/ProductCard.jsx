import { useState } from "react";

function getInitials(title = "") {
  const parts = title.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "PR";
  return parts.length === 1 ? parts[0].slice(0, 2).toUpperCase() : `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export default function ProductCard({ product, onAddToCart, onInspect }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showPhoto = Boolean(product.image) && !imgFailed;

  return (
    <article
      className="glass-card"
      style={{ overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "space-between" }}
    >
      <div>
        <div
          style={{
            height: "195px",
            background: "rgba(255, 255, 255, 0.04)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1rem",
            borderBottom: "1px solid rgba(148, 163, 184, 0.14)",
          }}
        >
          {showPhoto ? (
            <img
              src={product.image}
              alt={product.title}
              onError={() => setImgFailed(true)}
              style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
            />
          ) : (
            <div
              style={{
                width: "76px",
                height: "76px",
                borderRadius: "18px",
                background: "linear-gradient(135deg, rgba(99, 102, 241, 0.35), rgba(236, 72, 153, 0.3))",
                border: "1px solid rgba(148, 163, 184, 0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: "1.4rem",
              }}
            >
              {getInitials(product.title)}
            </div>
          )}
        </div>

        <div style={{ padding: "1.1rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.4rem", marginBottom: "0.5rem" }}>
            <span className="badge">{product.category}</span>
            {product.rating?.rate != null && (
              <span className="badge warning">★ {product.rating.rate}</span>
            )}
          </div>

          <h3 style={{ margin: "0 0 0.4rem", fontSize: "1.02rem", lineHeight: 1.35 }}>
            {product.title.length > 54 ? `${product.title.slice(0, 54)}...` : product.title}
          </h3>

          <div style={{ fontSize: "1.25rem", fontWeight: 800, color: "#c7d2fe" }}>
            ${Number(product.price).toFixed(2)}
          </div>
        </div>
      </div>

      <div style={{ padding: "0 1.1rem 1.1rem", display: "flex", gap: "0.55rem" }}>
        <button type="button" onClick={() => onAddToCart(product)} style={{ flex: 1 }}>
          + Add to Cart
        </button>
        <button type="button" className="secondary" onClick={() => onInspect(product.id)}>
          Details
        </button>
      </div>
    </article>
  );
}
