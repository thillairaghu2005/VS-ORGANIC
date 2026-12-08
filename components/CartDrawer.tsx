"use client";

import React, { useEffect } from "react";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { createCartOrderUrl } from "@/lib/whatsapp";
import { X, Plus, Minus, Trash2, ShoppingCart } from "lucide-react";

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    totalItems,
    totalPrice,
  } = useCart();
  const { language } = useLanguage();
  const isTa = language === "ta";

  useEffect(() => {
    if (!isCartOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const whatsappUrl = createCartOrderUrl(items, isTa ? "ta" : "en");

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1200,
        display: "flex",
        justifyContent: "flex-end",
      }}
      role="dialog"
      aria-modal="true"
      aria-label={isTa ? "கார்ட்" : "Shopping Cart"}
    >
      {/* Backdrop */}
      <div
        onClick={closeCart}
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(20, 22, 18, 0.55)",
          backdropFilter: "blur(3px)",
        }}
      />

      {/* Drawer Panel */}
      <aside
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "420px",
          height: "100%",
          backgroundColor: "#FFFFFF",
          display: "flex",
          flexDirection: "column",
          boxShadow: "-8px 0 32px rgba(20, 22, 18, 0.18)",
          zIndex: 1,
        }}
      >
        {/* Drawer Header */}
        <div
          style={{
            padding: "18px 20px",
            borderBottom: "1px solid #ECE7DD",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: "#FAF8F5",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <ShoppingCart size={20} strokeWidth={2} color="#9E6F1B" />
            <div>
              <h2
                className="font-serif"
                style={{
                  margin: 0,
                  fontSize: "19px",
                  fontWeight: 700,
                  color: "#141612",
                }}
              >
                {isTa ? "உங்கள் கார்ட்" : "Your Order Cart"}
              </h2>
              <span style={{ fontSize: "12px", color: "#6B675E", fontWeight: 500 }}>
                {isTa
                  ? `${totalItems} பொருட்கள் தேர்ந்தெடுக்கப்பட்டுள்ளன`
                  : `${totalItems} ${totalItems === 1 ? "item" : "items"} selected`}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={closeCart}
            aria-label={isTa ? "மூடு" : "Close cart"}
            style={{
              width: "34px",
              height: "34px",
              borderRadius: "50%",
              border: "1px solid #E5E0D5",
              backgroundColor: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: "#141612",
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Cart Items List */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "16px 20px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          {items.length === 0 ? (
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                padding: "40px 16px",
              }}
            >
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "50%",
                  backgroundColor: "#FAF8F5",
                  border: "1px solid #ECE7DD",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "14px",
                }}
              >
                <ShoppingCart size={28} strokeWidth={1.6} color="#9E6F1B" />
              </div>
              <h3
                style={{
                  margin: "0 0 6px 0",
                  fontSize: "16px",
                  fontWeight: 700,
                  color: "#141612",
                }}
              >
                {isTa ? "உங்கள் கார்ட் காலியாக உள்ளது" : "Your cart is empty"}
              </h3>
              <p
                style={{
                  margin: "0 0 18px 0",
                  fontSize: "13px",
                  color: "#6B675E",
                  maxWidth: "260px",
                  lineHeight: 1.5,
                }}
              >
                {isTa
                  ? "மரச்செக்கு எண்ணெய்கள், கருப்பட்டி மற்றும் பருப்பு வகைகளைச் சேர்த்து வாட்ஸ்அப்பில் ஆர்டர் செய்யவும்."
                  : "Add cold-pressed oils, jaggery, or pulses to build your list and send it directly on WhatsApp."}
              </p>
              <a
                href="#products"
                onClick={closeCart}
                className="btn-cta btn-cta-primary btn-cta-sm"
                style={{ textDecoration: "none" }}
              >
                {isTa ? "தயாரிப்புகளைப் பார்க்க" : "Browse Products"}
              </a>
            </div>
          ) : (
            items.map((item) => {
              const lineTotal = item.price * item.quantity;
              return (
                <div
                  key={item.key}
                  style={{
                    display: "flex",
                    gap: "12px",
                    padding: "12px",
                    borderRadius: "12px",
                    border: "1px solid #ECE7DD",
                    backgroundColor: "#FFFFFF",
                  }}
                >
                  <img
                    src={item.image}
                    alt={isTa ? item.nameTa : item.nameEn}
                    style={{
                      width: "64px",
                      height: "64px",
                      borderRadius: "8px",
                      objectFit: "cover",
                      flexShrink: 0,
                      border: "1px solid #F0EEE9",
                    }}
                  />

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        gap: "8px",
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div
                          style={{
                            fontSize: "14px",
                            fontWeight: 700,
                            color: "#141612",
                            lineHeight: 1.3,
                          }}
                        >
                          {isTa ? item.nameTa : item.nameEn}
                        </div>
                        <div
                          style={{
                            fontSize: "12px",
                            color: "#6B675E",
                            marginTop: "2px",
                          }}
                        >
                          {isTa ? item.variantTa : item.variantEn} • ₹{item.price}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={isTa ? "நீக்கு" : "Remove item"}
                        style={{
                          background: "none",
                          border: "none",
                          padding: "4px",
                          cursor: "pointer",
                          color: "#8A857B",
                          flexShrink: 0,
                        }}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginTop: "10px",
                      }}
                    >
                      {/* Quantity Stepper */}
                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          border: "1px solid #DFD9CE",
                          borderRadius: "8px",
                          overflow: "hidden",
                          backgroundColor: "#FAF8F5",
                        }}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity - 1)
                          }
                          aria-label={isTa ? "குறைக்க" : "Decrease quantity"}
                          style={{
                            width: "28px",
                            height: "28px",
                            border: "none",
                            background: "transparent",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                            color: "#141612",
                          }}
                        >
                          <Minus size={13} />
                        </button>
                        <span
                          style={{
                            minWidth: "28px",
                            textAlign: "center",
                            fontSize: "13px",
                            fontWeight: 700,
                            color: "#141612",
                          }}
                        >
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity + 1)
                          }
                          aria-label={isTa ? "அதிகரிக்க" : "Increase quantity"}
                          style={{
                            width: "28px",
                            height: "28px",
                            border: "none",
                            background: "transparent",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                            color: "#141612",
                          }}
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <div
                        style={{
                          fontSize: "14px",
                          fontWeight: 800,
                          color: "#141612",
                        }}
                      >
                        ₹{lineTotal}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div
            style={{
              padding: "16px 20px 20px",
              borderTop: "1px solid #ECE7DD",
              backgroundColor: "#FAF8F5",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "6px",
                fontSize: "13px",
                color: "#6B675E",
              }}
            >
              <span>{isTa ? "மொத்த பொருட்கள்" : "Total Items"}</span>
              <span style={{ fontWeight: 700, color: "#141612" }}>
                {totalItems}
              </span>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "14px",
              }}
            >
              <span
                style={{
                  fontSize: "15px",
                  fontWeight: 700,
                  color: "#141612",
                }}
              >
                {isTa ? "மொத்த தொகை" : "Estimated Total"}
              </span>
              <span
                style={{
                  fontSize: "20px",
                  fontWeight: 800,
                  color: "#141612",
                }}
              >
                ₹{totalPrice}
              </span>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                width: "100%",
                padding: "13px 18px",
                borderRadius: "10px",
                backgroundColor: "#166534",
                color: "#FFFFFF",
                fontSize: "14px",
                fontWeight: 700,
                textDecoration: "none",
                boxSizing: "border-box",
                boxShadow: "0 4px 12px rgba(22, 101, 52, 0.22)",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
              <span>
                {isTa
                  ? "வாட்ஸ்அப்பில் கார்ட் ஆர்டர் செய்க"
                  : "Order Cart on WhatsApp"}
              </span>
            </a>

            <button
              type="button"
              onClick={clearCart}
              style={{
                width: "100%",
                marginTop: "8px",
                padding: "8px",
                background: "none",
                border: "none",
                color: "#6B675E",
                fontSize: "12px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {isTa ? "கார்ட்டை காலி செய்க" : "Clear Cart"}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
