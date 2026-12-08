"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Users, Award } from "lucide-react";

export default function OrganicFamilySection() {
  const { language } = useLanguage();
  const isTa = language === "ta";

  const stats = [
    {
      id: "customers",
      icon: Users,
      value: "1,000+",
      labelEn: "Happy Customers",
      labelTa: "மகிழ்ச்சியான வாடிக்கையாளர்கள்",
      descEn: "Households & retail partners across Chennai, TN & Bengaluru",
      descTa: "சென்னை, தமிழ்நாடு & பெங்களூரு முழுவதும் குடும்பங்கள் மற்றும் கடைகள்",
      iconBg: "#F3F9F4",
      iconBorder: "#D4EBD9",
      iconColor: "#166534",
    },
    {
      id: "experience",
      icon: Award,
      value: "8+ Years",
      labelEn: "Experience",
      labelTa: "அனுபவம்",
      descEn: "Traditional Vaagai wood-pressed purity since 2018",
      descTa: "2018 முதல் பாரம்பரிய தூய தரம்",
      iconBg: "#FDF9F0",
      iconBorder: "#EFE4CE",
      iconColor: "#9E6F1B",
    },
  ];

  return (
    <section
      id="organic-family"
      style={{
        paddingTop: "48px",
        paddingBottom: "48px",
        backgroundColor: "#FFFFFF",
        borderTop: "1px solid #ECE7DD",
      }}
    >
      <div className="site-container">
        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <span className="eyebrow-text" style={{ display: "block", marginBottom: "6px" }}>
            {isTa ? "எங்கள் ஆர்கானிக் குடும்பம்" : "OUR ORGANIC FAMILY"}
          </span>
          <h2
            className="font-serif"
            style={{
              fontSize: "clamp(24px, 3.2vw, 32px)",
              fontWeight: 700,
              color: "#141612",
              lineHeight: 1.2,
              margin: 0,
            }}
          >
            {isTa ? "நம்பிக்கையும் பாரம்பரியமும்" : "Growing Together Since 2018"}
          </h2>
        </div>

        <div className="organic-family-grid">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #ECE7DD",
                  borderRadius: "16px",
                  padding: "22px 24px",
                  display: "flex",
                  alignItems: "center",
                  gap: "18px",
                  boxShadow: "0 2px 12px rgba(0, 0, 0, 0.025)",
                }}
              >
                <div
                  style={{
                    width: "54px",
                    height: "54px",
                    borderRadius: "14px",
                    backgroundColor: stat.iconBg,
                    border: `1px solid ${stat.iconBorder}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: stat.iconColor,
                    flexShrink: 0,
                  }}
                >
                  <Icon size={24} strokeWidth={1.9} />
                </div>

                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      gap: "8px",
                      flexWrap: "wrap",
                      marginBottom: "4px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "clamp(24px, 2.8vw, 30px)",
                        fontWeight: 800,
                        color: "#141612",
                        lineHeight: 1.1,
                      }}
                    >
                      {stat.value}
                    </span>
                    <span
                      style={{
                        fontSize: "14px",
                        fontWeight: 700,
                        color: "#9E6F1B",
                      }}
                    >
                      {isTa ? stat.labelTa : stat.labelEn}
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12.5px",
                      color: "#6B6E66",
                      lineHeight: 1.45,
                      margin: 0,
                    }}
                  >
                    {isTa ? stat.descTa : stat.descEn}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .organic-family-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 20px;
          max-width: 820px;
          margin: 0 auto;
        }
        @media (max-width: 720px) {
          .organic-family-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
