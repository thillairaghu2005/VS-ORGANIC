"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { createWhatsAppUrl } from "@/lib/whatsapp";

interface DualPromoBannersProps {
  onOpenEnquiry?: (defaultProduct?: string) => void;
}

export default function DualPromoBanners({ onOpenEnquiry }: DualPromoBannersProps = {}) {
  const { language } = useLanguage();

  return (
    <section
      style={{
        paddingTop: "20px",
        paddingBottom: "64px",
        backgroundColor: "#FFFFFF",
      }}
    >
      <div className="site-container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "24px",
          }}
          className="dual-banners-grid"
        >
          {/* WHOLESALE BANNER (Warm Sand / Cream Editorial Banner) */}
          <div
            className="promo-banner-card"
            style={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #ECE7DD",
              borderRadius: "16px",
              padding: "42px 36px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              overflow: "hidden",
              position: "relative",
              minHeight: "260px",
            }}
          >
            <div className="promo-banner-text" style={{ maxWidth: "62%", zIndex: 2 }}>
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: "#9E6F1B",
                  textTransform: "uppercase",
                  display: "block",
                  marginBottom: "8px",
                }}
              >
                {language === "ta" ? "மொத்த விநியோகம் 2026" : "WHOLESALE & BULK ORDERS"}
              </span>

              <h3
                className="font-serif"
                style={{
                  fontSize: "clamp(22px, 2.6vw, 30px)",
                  fontWeight: 600,
                  color: "#141612",
                  lineHeight: 1.15,
                  marginBottom: "8px",
                }}
              >
                {language === "ta" ? "சூப்பர் மார்க்கெட் & வணிகர்கள்" : "Retailers & Supermarkets"}
              </h3>

              <p
                style={{
                  fontSize: "12.5px",
                  color: "#6B6E66",
                  lineHeight: 1.5,
                  marginBottom: "20px",
                }}
              >
                {language === "ta"
                  ? "15 கிலோ மற்றும் 16 லிட்டர் டின் ஆர்டர்களுக்கு நேரடி ஆலை மொத்த விலை. இடைத்தரகர் இல்லை."
                  : "Special mill-gate rates on 15 kg & 16L tins. Zero intermediary margin, reliable dispatch."}
              </p>

              <a
                href={createWhatsAppUrl(
                  language === "ta"
                    ? "வணக்கம் VS Organic! 15 கிலோ / 16 லிட்டர் வணிக டின் மற்றும் மொத்த விநியோக விலை விவரங்கள் பெற விரும்புகிறேன்."
                    : "Hello VS Organic! I would like to enquire about 15kg / 16L commercial tins and bulk rates."
                )}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "7px",
                  padding: "10px 20px",
                  backgroundColor: "#FFFFFF",
                  color: "#166534",
                  border: "1px solid #C2DEC9",
                  borderRadius: "30px",
                  fontSize: "11.5px",
                  fontWeight: 700,
                  letterSpacing: "0.04em",
                  textDecoration: "none",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
                <span>{language === "ta" ? "வாட்ஸ்அப் மூலம் கேட்க" : "ENQUIRE ON WHATSAPP"}</span>
              </a>
            </div>

            {/* Right illustration of 15kg / 16L Wholesale Tin */}
            <div
              className="promo-banner-art"
              style={{
                width: "210px",
                height: "190px",
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 1,
              }}
            >
              <svg width="200" height="186" viewBox="0 0 200 186" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="tinBodyGrad" x1="36" y1="38" x2="154" y2="164" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#F4F2EC" />
                    <stop offset="28%" stopColor="#E4E0D5" />
                    <stop offset="55%" stopColor="#FAF8F3" />
                    <stop offset="82%" stopColor="#D6D1C4" />
                    <stop offset="100%" stopColor="#C3BDB0" />
                  </linearGradient>
                  <linearGradient id="tinSideGrad" x1="142" y1="38" x2="164" y2="164" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#CFC9BC" />
                    <stop offset="50%" stopColor="#B8B2A4" />
                    <stop offset="100%" stopColor="#9E988B" />
                  </linearGradient>
                  <linearGradient id="tinTopGrad" x1="42" y1="26" x2="158" y2="42" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FAF8F4" />
                    <stop offset="100%" stopColor="#DCD7CA" />
                  </linearGradient>
                  <linearGradient id="goldCapGrad" x1="112" y1="16" x2="136" y2="30" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#F5C451" />
                    <stop offset="55%" stopColor="#D99B26" />
                    <stop offset="100%" stopColor="#9E6F1B" />
                  </linearGradient>
                  <linearGradient id="oilDropGrad" x1="164" y1="108" x2="184" y2="156" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#F7CA5C" />
                    <stop offset="60%" stopColor="#D99B26" />
                    <stop offset="100%" stopColor="#9E6F1B" />
                  </linearGradient>
                  <radialGradient id="floorShadow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#141612" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#141612" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Soft Studio Contact Shadow */}
                <ellipse cx="102" cy="171" rx="68" ry="9" fill="url(#floorShadow)" />

                {/* Top Metal Handle */}
                <path
                  d="M72 30 C72 13, 108 13, 108 30"
                  stroke="#7D7970"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M74 29 C74 16, 106 16, 106 29"
                  stroke="#D8D4C9"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  fill="none"
                />

                {/* 3D Tin Top Lid */}
                <path
                  d="M44 38 L58 29 L154 29 L142 38 Z"
                  fill="url(#tinTopGrad)"
                  stroke="#BDB7AA"
                  strokeWidth="1"
                />

                {/* Golden Tamper-Proof Spout Cap */}
                <rect x="114" y="21" width="22" height="10" rx="2.5" fill="url(#goldCapGrad)" stroke="#8F6315" strokeWidth="0.8" />
                <line x1="118" y1="22" x2="118" y2="30" stroke="#FFF2C6" strokeWidth="0.8" strokeOpacity="0.6" />
                <line x1="125" y1="22" x2="125" y2="30" stroke="#FFF2C6" strokeWidth="0.8" strokeOpacity="0.6" />
                <line x1="132" y1="22" x2="132" y2="30" stroke="#FFF2C6" strokeWidth="0.8" strokeOpacity="0.6" />

                {/* 3D Tin Right Side Panel */}
                <path
                  d="M142 38 L154 29 L154 155 L142 166 Z"
                  fill="url(#tinSideGrad)"
                  stroke="#ABA598"
                  strokeWidth="1"
                />

                {/* Main Front Tin Body */}
                <rect
                  x="42"
                  y="38"
                  width="100"
                  height="128"
                  rx="4"
                  fill="url(#tinBodyGrad)"
                  stroke="#B8B2A4"
                  strokeWidth="1.2"
                />

                {/* Vertical Specular Sheen */}
                <rect x="49" y="42" width="12" height="120" rx="2" fill="#FFFFFF" fillOpacity="0.45" />

                {/* Embossed Horizontal Structural Ribs */}
                <line x1="43" y1="62" x2="141" y2="62" stroke="#B5AFA2" strokeWidth="1.2" />
                <line x1="43" y1="63.5" x2="141" y2="63.5" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.85" />
                <line x1="43" y1="142" x2="141" y2="142" stroke="#B5AFA2" strokeWidth="1.2" />
                <line x1="43" y1="143.5" x2="141" y2="143.5" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.85" />

                {/* Branded Front Label */}
                <rect
                  x="52"
                  y="73"
                  width="80"
                  height="58"
                  rx="6"
                  fill="#FFFFFF"
                  stroke="#E5DEC9"
                  strokeWidth="1"
                />
                <rect x="52" y="73" width="80" height="5" rx="2" fill="#9E6F1B" />
                <text x="92" y="92" textAnchor="middle" fill="#141612" fontSize="8" fontWeight="800" letterSpacing="0.8">
                  VS ORGANIC
                </text>
                <line x1="64" y1="97" x2="120" y2="97" stroke="#ECE6D8" strokeWidth="1" />
                <text x="92" y="111" textAnchor="middle" fill="#9E6F1B" fontSize="11.5" fontWeight="900">
                  16L / 15KG
                </text>
                <text x="92" y="123" textAnchor="middle" fill="#6B6E66" fontSize="6" fontWeight="700" letterSpacing="0.6">
                  COLD-PRESSED TIN
                </text>

                {/* Golden Oil Droplet Accent */}
                <path
                  d="M168 112 C168 112, 182 130, 182 141 C182 149, 175.8 155, 168 155 C160.2 155, 154 149, 154 141 C154 130, 168 112, 168 112 Z"
                  fill="url(#oilDropGrad)"
                  stroke="#9E6F1B"
                  strokeWidth="0.9"
                />
                <path
                  d="M163 137 C162 142, 164 146, 167 148"
                  stroke="#FFF4CC"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 860px) {
          .dual-banners-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 640px) {
          .promo-banner-card {
            padding: 26px 20px !important;
            min-height: auto !important;
          }
        }
        @media (max-width: 480px) {
          .promo-banner-text {
            max-width: 68% !important;
          }
          .promo-banner-art {
            width: 110px !important;
            height: 102px !important;
          }
          .promo-banner-art svg {
            width: 108px !important;
            height: 100px !important;
          }
        }
      `}</style>
    </section>
  );
}
