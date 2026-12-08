"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { createProductOrderUrl } from "@/lib/whatsapp";
import { Sparkles, ShoppingCart, Plus, Minus } from "lucide-react";

interface SignatureItem {
  id: string;
  sizeKey: string;
  nameEn: string;
  nameTa: string;
  subEn: string;
  subTa: string;
  variantEn: string;
  variantTa: string;
  price: number;
  originalPrice: number;
  image: string;
}

const SIGNATURE_ITEMS: SignatureItem[] = [
  {
    id: "groundnut-oil",
    sizeKey: "1L",
    nameEn: "Groundnut Oil",
    nameTa: "மரச்செக்கு கடலை எண்ணெய்",
    subEn: "Vaagai Wood-Pressed",
    subTa: "வாகை மரச்செக்கு",
    variantEn: "1 Litre",
    variantTa: "1 லிட்டர்",
    price: 250,
    originalPrice: 300,
    image: "/images/products/groundnut-oil.jpg",
  },
  {
    id: "sesame-oil",
    sizeKey: "1L",
    nameEn: "Sesame Oil",
    nameTa: "மரச்செக்கு நல்லெண்ணெய்",
    subEn: "Karuppu Ellu • Palm Jaggery",
    subTa: "கருப்பு எள் & கருப்பட்டி",
    variantEn: "1 Litre",
    variantTa: "1 லிட்டர்",
    price: 330,
    originalPrice: 380,
    image: "/images/products/sesame-oil.jpg",
  },
  {
    id: "coconut-oil",
    sizeKey: "1L",
    nameEn: "Coconut Oil",
    nameTa: "மரச்செக்கு தேங்காய் எண்ணெய்",
    subEn: "Sulphur-Free Sun-Dried Copra",
    subTa: "சல்பர் இல்லாத கொப்பரை",
    variantEn: "1 Litre",
    variantTa: "1 லிட்டர்",
    price: 380,
    originalPrice: 430,
    image: "/images/products/coconut-oil.jpg",
  },
  {
    id: "pure-ghee",
    sizeKey: "1kg",
    nameEn: "Pure Cow Ghee",
    nameTa: "சுத்தமான பசு நெய்",
    subEn: "Traditional Granular Danedar",
    subTa: "மணல் மணலான பசு நெய்",
    variantEn: "1 kg",
    variantTa: "1 கிலோ",
    price: 700,
    originalPrice: 780,
    image: "/images/products/pure-ghee.jpg",
  },
  {
    id: "cane-jaggery",
    sizeKey: "1kg",
    nameEn: "Jaggery",
    nameTa: "பாரம்பரிய வெல்லம்",
    subEn: "Chemical-Free Vellam",
    subTa: "ரசாயனம் அற்ற நாட்டு வெல்லம்",
    variantEn: "1 kg",
    variantTa: "1 கிலோ",
    price: 110,
    originalPrice: 130,
    image: "/images/products/traditional-jaggery.jpg",
  },
];

export default function SignatureProducts() {
  const { language } = useLanguage();
  const { items: cartItems, addToCart, updateQuantity, openCart } = useCart();
  const isTa = language === "ta";

  return (
    <section
      id="signature-products"
      style={{
        paddingTop: "56px",
        paddingBottom: "56px",
        backgroundColor: "#FFFFFF",
        borderBottom: "1px solid #ECE7DD",
      }}
    >
      <div className="site-container">
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
            marginBottom: "26px",
          }}
        >
          <div>
            <span
              className="eyebrow-text"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                marginBottom: "6px",
              }}
            >
              <Sparkles size={13} color="#9E6F1B" />
              <span>
                {isTa
                  ? "வாடிக்கையாளர் விருப்பம் • சிறப்புத் தொகுப்பு"
                  : "MOST LOVED • HOUSE SPECIALTIES"}
              </span>
            </span>

            <h2
              className="font-serif"
              style={{
                fontSize: "clamp(24px, 3.4vw, 34px)",
                fontWeight: 700,
                color: "#141612",
                margin: 0,
              }}
            >
              {isTa ? "எங்கள் சிறப்பு தயாரிப்புகள்" : "OUR SIGNATURE PRODUCTS"}
            </h2>
          </div>

          <a
            href="#products"
            style={{
              fontSize: "13px",
              fontWeight: 700,
              color: "#9E6F1B",
              textDecoration: "none",
            }}
          >
            {isTa ? "அனைத்து 15 பொருட்களையும் பார்க்க →" : "Explore Full Collection →"}
          </a>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "18px",
          }}
        >
          {SIGNATURE_ITEMS.map((item) => {
            const cartKey = `${item.id}__${item.sizeKey}`;
            const existingInCart = cartItems.find((c) => c.key === cartKey);

            return (
              <div
                key={item.id}
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "16px",
                  border: "1px solid #E8E3D9",
                  padding: "14px",
                  display: "flex",
                  flexDirection: "column",
                  boxShadow: "0 4px 14px rgba(20, 22, 18, 0.04)",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "1 / 1",
                    borderRadius: "12px",
                    overflow: "hidden",
                    backgroundColor: "#FFFFFF",
                    marginBottom: "12px",
                  }}
                >
                  <img
                    src={item.image}
                    alt={isTa ? item.nameTa : item.nameEn}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      top: "10px",
                      left: "10px",
                      background:
                        "linear-gradient(135deg, #B88528 0%, #D99B26 100%)",
                      color: "#FFFFFF",
                      fontSize: "10px",
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      padding: "4px 9px",
                      borderRadius: "999px",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.18)",
                    }}
                  >
                    {isTa ? "சிறப்பு" : "SIGNATURE"}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: "15.5px",
                    fontWeight: 700,
                    color: "#141612",
                    margin: "0 0 3px 0",
                    lineHeight: 1.3,
                  }}
                >
                  {isTa ? item.nameTa : item.nameEn}
                </h3>

                <p
                  style={{
                    fontSize: "12px",
                    color: "#6B675E",
                    margin: "0 0 10px 0",
                  }}
                >
                  {isTa ? item.subTa : item.subEn}
                </p>

                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    justifyContent: "space-between",
                    marginBottom: "12px",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                    <span
                      style={{
                        fontSize: "18px",
                        fontWeight: 800,
                        color: "#141612",
                      }}
                    >
                      ₹{item.price}
                    </span>
                    <span
                      style={{
                        fontSize: "12px",
                        color: "#84877E",
                        textDecoration: "line-through",
                      }}
                    >
                      ₹{item.originalPrice}
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: 700,
                      color: "#555750",
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #ECE7DD",
                      padding: "2px 8px",
                      borderRadius: "6px",
                    }}
                  >
                    {isTa ? item.variantTa : item.variantEn}
                  </span>
                </div>

                <div
                  style={{
                    marginTop: "auto",
                    display: "flex",
                    gap: "8px",
                    alignItems: "center",
                  }}
                >
                  {existingInCart ? (
                    <div
                      style={{
                        flex: 1,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        background:
                          "linear-gradient(135deg, #1E5631 0%, #166534 55%, #124E27 100%)",
                        color: "#FFFFFF",
                        borderRadius: "10px",
                        border: "1px solid #14532D",
                        padding: "4px 5px",
                        height: "40px",
                        boxSizing: "border-box",
                        boxShadow:
                          "0 4px 12px rgba(22, 101, 52, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.22)",
                      }}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(cartKey, existingInCart.quantity - 1)
                        }
                        aria-label={isTa ? "குறைக்க" : "Decrease quantity"}
                        style={{
                          width: "30px",
                          height: "30px",
                          borderRadius: "7px",
                          border: "1px solid rgba(255, 255, 255, 0.22)",
                          backgroundColor: "rgba(255, 255, 255, 0.14)",
                          color: "#FFFFFF",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                        }}
                      >
                        <Minus size={13} strokeWidth={2.4} />
                      </button>

                      <button
                        type="button"
                        onClick={openCart}
                        style={{
                          flex: 1,
                          background: "none",
                          border: "none",
                          color: "#FFFFFF",
                          fontSize: "12px",
                          fontWeight: 700,
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "5px",
                        }}
                      >
                        <ShoppingCart size={13} strokeWidth={2.2} />
                        <span>
                          {isTa
                            ? `கார்ட்டில் (${existingInCart.quantity})`
                            : `In Cart (${existingInCart.quantity})`}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(cartKey, existingInCart.quantity + 1)
                        }
                        aria-label={isTa ? "அதிகரிக்க" : "Increase quantity"}
                        style={{
                          width: "30px",
                          height: "30px",
                          borderRadius: "7px",
                          border: "1px solid rgba(255, 255, 255, 0.22)",
                          backgroundColor: "rgba(255, 255, 255, 0.14)",
                          color: "#FFFFFF",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                        }}
                      >
                        <Plus size={13} strokeWidth={2.4} />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        addToCart({
                          key: cartKey,
                          productId: item.id,
                          nameEn: item.nameEn,
                          nameTa: item.nameTa,
                          variantEn: item.variantEn,
                          variantTa: item.variantTa,
                          price: item.price,
                          originalPrice: item.originalPrice,
                          image: item.image,
                        })
                      }
                      style={{
                        flex: 1,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "7px",
                        background:
                          "linear-gradient(135deg, #B88528 0%, #D99B26 52%, #9E6F1B 100%)",
                        color: "#FFFFFF",
                        border: "1px solid #9A6C18",
                        borderRadius: "10px",
                        height: "40px",
                        padding: "0 12px",
                        fontSize: "12.5px",
                        fontWeight: 700,
                        cursor: "pointer",
                        boxSizing: "border-box",
                        boxShadow:
                          "0 4px 12px rgba(158, 111, 27, 0.26), inset 0 1px 0 rgba(255, 255, 255, 0.3)",
                      }}
                    >
                      <ShoppingCart size={14} strokeWidth={2.2} />
                      <span>{isTa ? "கார்ட்டில் சேர்" : "Add to Cart"}</span>
                    </button>
                  )}

                  <a
                    href={createProductOrderUrl({
                      productName: isTa ? item.nameTa : item.nameEn,
                      variant: isTa ? item.variantTa : item.variantEn,
                      displayedPrice: item.price,
                      language: isTa ? "ta" : "en",
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={isTa ? "வாட்ஸ்அப்பில் ஆர்டர் செய்க" : "Order on WhatsApp"}
                    aria-label={isTa ? "வாட்ஸ்அப்பில் ஆர்டர் செய்க" : "Order on WhatsApp"}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background:
                        "linear-gradient(180deg, #F5FBF7 0%, #E6F4EB 100%)",
                      color: "#166534",
                      border: "1px solid #B7DFC2",
                      borderRadius: "10px",
                      width: "40px",
                      height: "40px",
                      flexShrink: 0,
                      textDecoration: "none",
                      boxSizing: "border-box",
                      boxShadow:
                        "0 2px 8px rgba(22, 101, 52, 0.08), inset 0 1px 0 #FFFFFF",
                    }}
                  >
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                    </svg>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
