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
              backgroundColor: "#F5EFE6",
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
                    ? "வணக்கம், 15 கிலோ வணிக டின் மற்றும் மொத்த விநியோக விலை விவரங்கள் பெற விரும்புகிறேன். இந்தக் கோரிக்கையை அனுப்ப WhatsApp-இல் Send-ஐ அழுத்தவும்."
                    : "Hello VS Organic, I would like to enquire about 15kg commercial tins and bulk rates. Please press Send in WhatsApp to submit this enquiry."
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

            {/* Right illustration of 15kg Wholesale Tin */}
            <div
              className="promo-banner-art"
              style={{
                width: "120px",
                height: "170px",
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 1,
              }}
            >
              <svg width="110" height="150" viewBox="0 0 110 150" fill="none">
                <ellipse cx="55" cy="142" rx="42" ry="6" fill="#201C17" fillOpacity="0.1" />
                <rect x="18" y="30" width="74" height="110" rx="8" fill="#E8E5DD" stroke="#B8B4AA" strokeWidth="1.2" />
                <line x1="18" y1="60" x2="92" y2="60" stroke="#FFFFFF" strokeWidth="1" />
                <line x1="18" y1="105" x2="92" y2="105" stroke="#FFFFFF" strokeWidth="1" />
                <path d="M36 30 C36 14, 74 14, 74 30" stroke="#8A877E" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                <rect x="66" y="22" width="18" height="9" rx="2" fill="#DF9F28" />
                <rect x="28" y="68" width="54" height="34" rx="4" fill="#FFFFFF" />
                <text x="55" y="80" textAnchor="middle" fill="#141612" fontSize="5.5" fontWeight="800">VS ORGANIC</text>
                <text x="55" y="92" textAnchor="middle" fill="#9E6F1B" fontSize="8" fontWeight="900">16L TIN</text>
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
            width: 85px !important;
            height: 125px !important;
          }
          .promo-banner-art svg {
            width: 80px !important;
            height: 110px !important;
          }
        }
      `}</style>
    </section>
  );
}
