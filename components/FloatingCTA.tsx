"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Phone } from "lucide-react";

export default function FloatingCTA() {
  const { language } = useLanguage();
  const isTa = language === "ta";

  const whatsappMessage = encodeURIComponent(
    isTa
      ? "வணக்கம், வி.எஸ் ஆர்கானிக்ஸ் தயாரிப்புகளை வாட்ஸ்அப் மூலம் ஆர்டர் செய்ய விரும்புகிறேன்."
      : "Hello VS Organic, I would like to place an order via WhatsApp."
  );

  return (
    <>
      {/* ========================================================= */}
      {/* DESKTOP FLOATING PILL (> 768px)                          */}
      {/* ========================================================= */}
      <div className="desktop-floating-cta">
        {/* WhatsApp Fast Order Trigger */}
        <a
          href={`https://wa.me/919150766377?text=${whatsappMessage}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Order on WhatsApp"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            backgroundColor: "#F4FAF6",
            color: "#166534",
            border: "1.5px solid #B7DEC2",
            padding: "11px 20px",
            borderRadius: "9999px",
            boxShadow: "0 6px 20px rgba(20, 22, 18, 0.1)",
            textDecoration: "none",
            fontWeight: 700,
            fontSize: "13.5px",
            letterSpacing: "0.01em",
            transition: "all 0.25s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#E6F4EA";
            e.currentTarget.style.transform = "scale(1.03) translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 8px 24px rgba(20, 22, 18, 0.14)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#F4FAF6";
            e.currentTarget.style.transform = "scale(1) translateY(0)";
            e.currentTarget.style.boxShadow = "0 6px 20px rgba(20, 22, 18, 0.1)";
          }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
          </svg>
          <span>{isTa ? "வாட்ஸ்அப் ஆர்டர்" : "Order on WhatsApp"}</span>
        </a>
      </div>

      {/* ========================================================= */}
      {/* MOBILE DOCKED BOTTOM ACTION BAR (<= 768px)               */}
      {/* ========================================================= */}
      <nav aria-label="Mobile Quick Actions" className="mobile-bottom-bar">
        {/* 1. Direct Tap-to-Call */}
        <a
          href="tel:9150766377"
          className="mobile-bar-action"
          aria-label="Call Mill"
        >
          <div className="mobile-bar-icon-wrap">
            <Phone size={18} strokeWidth={2.2} />
          </div>
          <span className="mobile-bar-label">{isTa ? "அழைக்க" : "Call"}</span>
        </a>

        {/* 2. Direct WhatsApp Order Action */}
        <a
          href={`https://wa.me/919150766377?text=${whatsappMessage}`}
          target="_blank"
          rel="noreferrer"
          className="mobile-bar-action mobile-bar-whatsapp"
          aria-label="Order on WhatsApp"
        >
          <div className="mobile-bar-whatsapp-inner">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
            </svg>
            <span className="mobile-whatsapp-label">
              {isTa ? "வாட்ஸ்அப் ஆர்டர்" : "Order on WhatsApp"}
            </span>
          </div>
        </a>
      </nav>

      <style jsx>{`
        /* Desktop Floating Position */
        .desktop-floating-cta {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 90;
          display: flex;
          align-items: center;
        }

        /* Mobile Docked Bottom Bar */
        .mobile-bottom-bar {
          display: none;
        }

        @media (max-width: 768px) {
          .desktop-floating-cta {
            display: none !important;
          }

          .mobile-bottom-bar {
            display: grid !important;
            grid-template-columns: 80px 1fr;
            align-items: center;
            gap: 10px;
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            z-index: 95;
            background-color: rgba(255, 255, 255, 0.96);
            backdrop-filter: blur(14px);
            -webkit-backdrop-filter: blur(14px);
            border-top: 1px solid #E8E2D5;
            padding: 8px 14px calc(8px + env(safe-area-inset-bottom, 0px)) 14px;
            box-shadow: 0 -4px 22px rgba(20, 22, 18, 0.08);
          }

          .mobile-bar-action {
            display: flex;
            flex-direction: column;
            align-items: center;
            justifyContent: center;
            background: none;
            border: none;
            padding: 4px;
            color: #555750;
            text-decoration: none;
            cursor: pointer;
            transition: transform 0.15s ease, color 0.15s ease;
            -webkit-tap-highlight-color: transparent;
            user-select: none;
          }

          .mobile-bar-action:active {
            transform: scale(0.95);
          }

          .mobile-bar-icon-wrap {
            width: 32px;
            height: 28px;
            display: flex;
            align-items: center;
            justifyContent: center;
            color: #141612;
          }

          .mobile-bar-label {
            font-size: 11px;
            font-weight: 600;
            letter-spacing: 0.01em;
            margin-top: 2px;
            color: #6B6E66;
            white-space: nowrap;
          }

          .mobile-bar-whatsapp {
            padding: 0;
          }

          .mobile-bar-whatsapp-inner {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            background-color: #F2F8F4;
            color: #166534;
            border: 1px solid #B7DEC2;
            padding: 10px 16px;
            border-radius: 9999px;
            box-shadow: 0 2px 8px rgba(20, 22, 18, 0.06);
            width: 100%;
          }

          .mobile-whatsapp-label {
            font-size: 13px;
            font-weight: 700;
            letter-spacing: 0.01em;
            white-space: nowrap;
          }
        }
      `}</style>
    </>
  );
}
