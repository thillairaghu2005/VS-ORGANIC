"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import { PRODUCTS_DATA, ProductItem } from "@/components/ProductCatalog";
import { useLanguage } from "@/context/LanguageContext";
import { createProductOrderUrl } from "@/lib/whatsapp";
import {
  Search,
  X,
  TrendingUp,
  Sparkles,
  ArrowRight,
  Star,
  Package,
} from "lucide-react";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenEnquiry?: (productName?: string) => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const { language } = useLanguage();
  const isTa = language === "ta";

  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    } else {
      setQuery("");
    }
  }, [isOpen]);

  // Suggested keywords / Popular searches
  const POPULAR_SEARCHES = [
    { labelEn: "Palm Jaggery (Karuppatti)", labelTa: "கருப்பட்டி", query: "karuppatti" },
    { labelEn: "Country Sugar", labelTa: "நாட்டு சர்க்கரை", query: "country sugar" },
    { labelEn: "Groundnut Oil", labelTa: "கடலை எண்ணெய்", query: "groundnut" },
    { labelEn: "Sesame Oil", labelTa: "நல்லெண்ணெய்", query: "sesame" },
    { labelEn: "Coconut Oil", labelTa: "தேங்காய் எண்ணெய்", query: "coconut" },
    { labelEn: "Lamp & Mahua Oil", labelTa: "விளக்கு & இலுப்பை எண்ணெய்", query: "oil" },
    { labelEn: "Toor & Chana Dal", labelTa: "துவரம் & கடலைப் பருப்பு", query: "dal" },
    { labelEn: "Moong & Urad Dal", labelTa: "பாசி & உளுந்தம் பருப்பு", query: "paruppu" },
  ];

  // Autocomplete matching dictionary
  const AUTOCOMPLETE_ITEMS = [
    "Palm Jaggery (Karuppatti) - கருப்பட்டி",
    "Jaggery - வெல்லம்",
    "Palm Jaggery Powder - பனங்கருப்பட்டி தூள்",
    "Country Sugar - நாட்டு சர்க்கரை",
    "Groundnut Oil - கடலை எண்ணெய்",
    "Sesame Oil (Gingelly Oil) - நல்லெண்ணெய்",
    "Coconut Oil - தேங்காய் எண்ணெய்",
    "Deepam Oil - ஆமணக்கு விளக்கு எண்ணெய்",
    "Mustard Oil - கடுகு எண்ணெய்",
    "Neem Oil - வேப்ப எண்ணெய்",
    "Mahua Oil (Iluppai Oil) - இலுப்பை எண்ணெய்",
    "Toor Dal (Pigeon Peas) - துவரம் பருப்பு",
    "Chana Dal (Bengal Gram) - கடலைப் பருப்பு",
    "Moong Dal (Green Gram) - பாசிப் பருப்பு",
    "Urad Dal (Black Gram) - உளுந்தம் பருப்பு",
  ];

  // Find autocomplete suggestions based on current query
  const autocompleteSuggestions = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q || q.length < 1) return [];
    return AUTOCOMPLETE_ITEMS.filter((item) =>
      item.toLowerCase().includes(q)
    ).slice(0, 4);
  }, [query]);

  // Filtered Products
  const filteredProducts = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return PRODUCTS_DATA;

    return PRODUCTS_DATA.filter((p) => {
      return (
        p.nameEn.toLowerCase().includes(q) ||
        p.nameTa.toLowerCase().includes(q) ||
        p.subEn.toLowerCase().includes(q) ||
        p.descEn.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.taglineEn.toLowerCase().includes(q) ||
        p.sizes.some((s) => s.label.toLowerCase().includes(q) || s.packaging.toLowerCase().includes(q))
      );
    });
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="search-modal-overlay"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 120,
        backgroundColor: "rgba(0, 0, 0, 0.6)",
        backdropFilter: "blur(5px)",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "50px 16px 20px 16px",
      }}
      onClick={onClose}
    >
      <div
        className="search-modal-card"
        style={{
          width: "100%",
          maxWidth: "680px",
          backgroundColor: "#FFFFFF",
          borderRadius: "20px",
          boxShadow: "0 25px 60px rgba(0, 0, 0, 0.2)",
          overflow: "hidden",
          maxHeight: "85vh",
          display: "flex",
          flexDirection: "column",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: "18px 22px",
            borderBottom: "1px solid #EFECE6",
            gap: "14px",
            backgroundColor: "#FFFFFF",
          }}
        >
          <Search size={20} strokeWidth={2} color="#9E6F1B" />
          <input
            ref={inputRef}
            type="text"
            placeholder={
              isTa
                ? "கடலை எண்ணெய், நல்லெண்ணெய், தேங்காய் எண்ணெய், நெய், வெல்லம் தேடவும்..."
                : "Search cold-pressed oils, pure cow ghee, organic jaggery..."
            }
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              flex: 1,
              border: "none",
              outline: "none",
              fontSize: "15px",
              fontFamily: "var(--font-inter)",
              color: "#141612",
              fontWeight: 500,
            }}
          />

          {query && (
            <button
              onClick={() => setQuery("")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#84877E",
                padding: "4px",
                display: "flex",
                alignItems: "center",
              }}
              title="Clear search"
            >
              <X size={16} strokeWidth={2} />
            </button>
          )}

          <button
            onClick={onClose}
            style={{
              padding: "4px 10px",
              fontSize: "11px",
              fontWeight: 700,
              color: "#84877E",
              backgroundColor: "#FAF8F5",
              border: "1px solid #ECE7DD",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            ESC
          </button>
        </div>

        {/* Autocomplete Quick Matches (As you type) */}
        {autocompleteSuggestions.length > 0 && query.trim().length > 0 && (
          <div
            style={{
              backgroundColor: "#FAF8F5",
              padding: "10px 22px",
              borderBottom: "1px solid #ECE7DD",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              flexWrap: "wrap",
            }}
          >
            <span style={{ fontSize: "11px", color: "#84877E", fontWeight: 600 }}>Suggestions:</span>
            {autocompleteSuggestions.map((item) => (
              <button
                key={item}
                onClick={() => setQuery(item.split(" ")[0])}
                style={{
                  padding: "3px 10px",
                  borderRadius: "14px",
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #DCD8CF",
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#141612",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <span>{item}</span>
                <ArrowRight size={10} color="#9E6F1B" />
              </button>
            ))}
          </div>
        )}

        {/* Popular / Trending Searches Strip */}
        {!query && (
          <div
            style={{
              padding: "14px 22px",
              backgroundColor: "#FAF8F5",
              borderBottom: "1px solid #ECE7DD",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px", color: "#9E6F1B", fontSize: "11px", fontWeight: 700, textTransform: "uppercase" }}>
              <TrendingUp size={14} strokeWidth={2.2} />
              <span>{isTa ? "பிரபலமான தேடல்கள்" : "POPULAR SEARCHES"}</span>
            </div>

            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {POPULAR_SEARCHES.map((item) => (
                <button
                  key={item.query}
                  onClick={() => setQuery(item.query)}
                  style={{
                    padding: "5px 12px",
                    borderRadius: "20px",
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #ECE7DD",
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#141612",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    transition: "all 0.15s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#FAF4E8";
                    e.currentTarget.style.borderColor = "#9E6F1B";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "#FFFFFF";
                    e.currentTarget.style.borderColor = "#ECE7DD";
                  }}
                >
                  <span>{isTa ? item.labelTa : item.labelEn}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results List */}
        <div style={{ padding: "16px 22px", overflowY: "auto", flex: 1 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "12px",
            }}
          >
            <span
              style={{
                fontSize: "11.5px",
                textTransform: "uppercase",
                color: "#9E6F1B",
                fontWeight: 700,
                letterSpacing: "0.06em",
              }}
            >
              {filteredProducts.length} {isTa ? "தயாரிப்புகள் கிடைத்துள்ளன" : "Available Products"}
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div style={{ textAlign: "center", padding: "40px 10px" }}>
              <Package size={36} color="#84877E" style={{ margin: "0 auto 8px auto" }} />
              <p style={{ fontSize: "14px", fontWeight: 600, color: "#141612", marginBottom: "4px" }}>
                {isTa ? "பொருட்கள் எதுவும் கிடைக்கவில்லை" : "No matching products found"}
              </p>
              <p style={{ fontSize: "12px", color: "#84877E" }}>
                {isTa
                  ? "வேறு வார்த்தைகளை பயன்படுத்தி தேடவும் அல்லது கீழே உள்ள பரிந்துரைகளை தேர்ந்தெடுக்கவும்."
                  : "Try searching for peanut oil, sesame, coconut, ghee, or jaggery."}
              </p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {filteredProducts.map((item) => {
                const defaultSize = item.sizes[0];
                return (
                  <div
                    key={item.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "12px 14px",
                      borderRadius: "12px",
                      backgroundColor: "#FAF8F5",
                      border: "1px solid #ECE7DD",
                      gap: "12px",
                      transition: "all 0.2s",
                    }}
                  >
                    {/* Thumbnail Image */}
                    <div
                      style={{
                        width: "56px",
                        height: "56px",
                        borderRadius: "8px",
                        backgroundColor: "#FFFFFF",
                        border: "1px solid #ECE7DD",
                        overflow: "hidden",
                        flexShrink: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.nameEn}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    </div>

                    {/* Info */}
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "2px" }}>
                        <span
                          style={{
                            fontSize: "9px",
                            fontWeight: 700,
                            color: "#9E6F1B",
                            textTransform: "uppercase",
                          }}
                        >
                          {item.brand}
                        </span>
                        <span style={{ color: "#D49C36", fontSize: "11px" }}>★ {item.rating}</span>
                      </div>

                      <h4
                        style={{
                          fontSize: "14px",
                          fontWeight: 700,
                          color: "#141612",
                          margin: 0,
                          lineHeight: 1.3,
                        }}
                      >
                        {isTa ? item.nameTa : item.nameEn}
                      </h4>

                      <p style={{ fontSize: "11.5px", color: "#84877E", margin: "2px 0 0 0" }}>
                        ₹{defaultSize.price} / {isTa ? defaultSize.labelTa : defaultSize.label}
                      </p>
                    </div>

                    {/* Quick WhatsApp Order CTA */}
                    <div style={{ flexShrink: 0 }}>
                      <a
                        href={createProductOrderUrl({
                          productName: isTa ? item.nameTa : item.nameEn,
                          variant: isTa ? defaultSize.labelTa : defaultSize.label,
                          displayedPrice: defaultSize.price,
                          language: isTa ? "ta" : "en",
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-cta"
                        style={{
                          backgroundColor: "#F2F8F4",
                          color: "#166534",
                          border: "1px solid #C2DEC9",
                          fontSize: "12px",
                          fontWeight: 700,
                          padding: "8px 14px",
                          borderRadius: "8px",
                          textDecoration: "none",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "6px",
                        }}
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                        </svg>
                        <span>{isTa ? "வாட்ஸ்அப் ஆர்டர்" : "Order on WhatsApp"}</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 480px) {
          .search-modal-overlay {
            padding: 12px 10px !important;
          }
          .search-modal-card {
            border-radius: 16px !important;
            max-height: 94vh !important;
          }
        }
      `}</style>
    </div>
  );
}
