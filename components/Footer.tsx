"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import PolicyModal, { PolicyType } from "./PolicyModal";
import { Phone, MapPin, Clock } from "lucide-react";
import { createGeneralEnquiryUrl } from "@/lib/whatsapp";

interface FooterProps {
  onOpenEnquiry?: (defaultProduct?: string) => void;
}

export default function Footer({}: FooterProps = {}) {
  const { language } = useLanguage();
  const isTa = language === "ta";

  const [activePolicy, setActivePolicy] = useState<PolicyType | null>(null);

  return (
    <>
      <footer
        id="contact"
        style={{
          backgroundColor: "#FFFFFF",
          borderTop: "1px solid #ECE7DD",
          paddingTop: "36px",
          paddingBottom: "24px",
        }}
      >
        <div className="site-container">
          {/* Compact 2-Column Footer Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.6fr 1fr",
              gap: "32px",
              marginBottom: "28px",
            }}
            className="lux-footer-grid"
          >
            {/* Column 1: Brand & Direct Contacts */}
            <div>
              <a
                href="#"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  textDecoration: "none",
                  marginBottom: "10px",
                }}
              >
                <img
                  src="/images/products/Logo.PNG"
                  alt="VS Organic Logo"
                  style={{
                    width: "42px",
                    height: "42px",
                    objectFit: "contain",
                    borderRadius: "50%",
                    flexShrink: 0,
                  }}
                />
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <span
                    className="font-serif"
                    style={{
                      fontSize: "21px",
                      fontWeight: 700,
                      letterSpacing: "0.04em",
                      color: "#141612",
                      lineHeight: 1.1,
                    }}
                  >
                    VS ORGANIC
                  </span>
                  <span
                    style={{
                      fontSize: "9px",
                      letterSpacing: "0.16em",
                      color: "#9E6F1B",
                      textTransform: "uppercase",
                      fontWeight: 700,
                      marginTop: "2px",
                    }}
                  >
                    {isTa ? "மரச்செக்கு எண்ணெய் • 2018 முதல்" : "CHEKKU OILS • EST. 2018"}
                  </span>
                </div>
              </a>

              <p
                style={{
                  fontSize: "12.5px",
                  lineHeight: 1.5,
                  color: "#6B6E66",
                  marginBottom: "12px",
                  maxWidth: "340px",
                }}
              >
                {isTa
                  ? "பாரம்பரிய வாகை மரச்செக்கு எண்ணெய்கள் மற்றும் இயற்கை உணவுகள் — 10 கிளைகளில் நேரடி ஆலை விநியோகம்."
                  : "Traditional Vaagai wood-pressed oils & organic essentials directly from our mills across 10 regional branches."}
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px 18px", alignItems: "center" }}>
                <a
                  href="tel:9150766377"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    color: "#141612",
                    fontSize: "12.5px",
                    fontWeight: 700,
                    textDecoration: "none",
                  }}
                >
                  <Phone size={13} color="#9E6F1B" strokeWidth={2} />
                  <span>+91 9150766377 / 9655336376</span>
                </a>

                <a
                  href={createGeneralEnquiryUrl(isTa ? "ta" : "en")}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    backgroundColor: "#F2F8F4",
                    color: "#166534",
                    border: "1px solid #C2DEC9",
                    padding: "5px 12px",
                    borderRadius: "20px",
                    fontSize: "12px",
                    fontWeight: 700,
                    textDecoration: "none",
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                  </svg>
                  <span>{isTa ? "வாட்ஸ்அப் ஆர்டர்" : "Order on WhatsApp"}</span>
                </a>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 16px", marginTop: "10px", fontSize: "11.5px", color: "#6B6E66" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                  <MapPin size={12} color="#9E6F1B" />
                  <span>{isTa ? "பெங்களூரு, கோவை, சேலம் & 10 கிளைகள்" : "Bengaluru, Coimbatore, Salem & 10 Hubs"}</span>
                </span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                  <Clock size={12} color="#9E6F1B" />
                  <span>Mon – Sat: 8 AM – 8:30 PM</span>
                </span>
              </div>
            </div>

            {/* Column 2: Policies & FSSAI */}
            <div>
              <h4
                style={{
                  fontSize: "11.5px",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#141612",
                  marginBottom: "10px",
                }}
              >
                {isTa ? "கொள்கைகள் & தரம்" : "POLICIES & SAFETY"}
              </h4>

              <ul style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <li>
                  <button
                    onClick={() => setActivePolicy("shipping")}
                    style={{ background: "none", border: "none", padding: 0, textAlign: "left", fontSize: "12.5px", color: "#555750", cursor: "pointer" }}
                  >
                    {isTa ? "விநியோகம் & டெலிவரி" : "Shipping & Delivery"}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActivePolicy("returns")}
                    style={{ background: "none", border: "none", padding: 0, textAlign: "left", fontSize: "12.5px", color: "#555750", cursor: "pointer" }}
                  >
                    {isTa ? "மாற்றுதல் & ரீபண்ட்" : "Return & Refund Policy"}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActivePolicy("privacy")}
                    style={{ background: "none", border: "none", padding: 0, textAlign: "left", fontSize: "12.5px", color: "#555750", cursor: "pointer" }}
                  >
                    {isTa ? "தனியுரிமை & விதிமுறைகள்" : "Privacy & Terms"}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActivePolicy("fssai")}
                    style={{ background: "none", border: "none", padding: 0, textAlign: "left", fontSize: "12.5px", color: "#166534", fontWeight: 700, cursor: "pointer" }}
                  >
                    {isTa ? "FSSAI தரச்சான்று ✓" : "FSSAI Certified ✓"}
                  </button>
                </li>
              </ul>

              {/* Certification Badges */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px",
                  marginTop: "12px",
                }}
              >
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "5px",
                    padding: "4px 10px",
                    borderRadius: "999px",
                    backgroundColor: "#EEF7F1",
                    border: "1px solid #C2DEC9",
                    color: "#166534",
                    fontSize: "11px",
                    fontWeight: 700,
                  }}
                >
                  ✓ {isTa ? "MSME சான்றிதழ்" : "MSME Certified"}
                </span>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "5px",
                    padding: "4px 10px",
                    borderRadius: "999px",
                    backgroundColor: "#FBF7EE",
                    border: "1px solid #E5D4B3",
                    color: "#9E6F1B",
                    fontSize: "11px",
                    fontWeight: 700,
                  }}
                >
                  ✓ {isTa ? "ஊட்டச்சத்து சான்றிதழ்" : "Nutrition Certified"}
                </span>
              </div>
            </div>
          </div>

          {/* Compact Bottom Copyright Bar */}
          <div
            className="footer-bottom-bar"
            style={{
              paddingTop: "16px",
              borderTop: "1px solid #ECE7DD",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "10px",
              fontSize: "11.5px",
              color: "#84877E",
            }}
          >
            <div>
              <span>© 2026 VS Organic Chekku Oil. All Rights Reserved.</span>
              <span style={{ margin: "0 8px" }}>•</span>
              <span>Founded 2018</span>
            </div>

            <div style={{ color: "#9E6F1B", fontWeight: 700 }}>
              {isTa
                ? "V.S. Organic – தரத்தை நம்புங்கள். நியாயமான விலையைப் பெறுங்கள்."
                : "V.S. Organic – Quality You Trust. Prices You Deserve."}
            </div>
          </div>
        </div>

        <style jsx>{`
          ul li a,
          ul li button {
            display: inline-block;
            padding: 2px 0;
            transition: color 0.15s ease;
          }
          @media (min-width: 769px) {
            .footer-bottom-bar {
              padding-right: 190px;
            }
          }
          @media (max-width: 820px) {
            .lux-footer-grid {
              grid-template-columns: 1fr 1fr !important;
              gap: 24px !important;
            }
          }
          @media (max-width: 560px) {
            .lux-footer-grid {
              grid-template-columns: 1fr !important;
              gap: 20px !important;
              margin-bottom: 24px !important;
            }
          }
        `}</style>
      </footer>

      {/* Policy Modal Viewer */}
      {activePolicy && (
        <PolicyModal
          isOpen={true}
          onClose={() => setActivePolicy(null)}
          policyType={activePolicy}
        />
      )}
    </>
  );
}
