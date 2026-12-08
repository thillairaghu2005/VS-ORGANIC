"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

interface HeroProps {
  onOpenEnquiry?: (defaultProduct?: string) => void;
}

export default function Hero({ onOpenEnquiry }: HeroProps) {
  const { language } = useLanguage();
  const isTa = language === "ta";

  const PRODUCTS = [
    {
      id: "palm-jaggery",
      nameEn: "Palm Jaggery (Karuppatti)",
      nameTa: "கருப்பட்டி",
      subEn: "Pure Udangudi Panai Karuppatti",
      subTa: "சுத்தமான பனை கருப்பட்டி",
      highlightEn: "Handcrafted by boiling pure palm neera without sulphur or refined sugar. Rich in iron & minerals.",
      highlightTa: "பதநீரை பாரம்பரிய முறையில் காய்ச்சி தயாரிக்கப்பட்ட அசல் பனை கருப்பட்டி.",
      image: "/images/products/palm-jaggery.jpg",
      qualityEn: "₹350 / kg • ₹175 / ½ kg",
      qualityTa: "₹350 / 1 கிலோ • ₹175 / அரை கிலோ",
    },
    {
      id: "cane-jaggery",
      nameEn: "Jaggery",
      nameTa: "வெல்லம்",
      subEn: "Traditional Chemical-Free Vellam",
      subTa: "பாரம்பரிய நாட்டு வெல்லம்",
      highlightEn: "Unbleached sugarcane jaggery prepared without chemical bleaches. Pure natural sweetness.",
      highlightTa: "எவ்வித ரசாயன நிறமூட்டிகளும் இல்லாத பாரம்பரிய நாட்டு வெல்லம்.",
      image: "/images/products/traditional-jaggery.jpg",
      qualityEn: "₹110 / kg • ₹55 / ½ kg",
      qualityTa: "₹110 / 1 கிலோ • ₹55 / அரை கிலோ",
    },
    {
      id: "palm-jaggery-powder",
      nameEn: "Palm Jaggery Powder",
      nameTa: "பனங்கருப்பட்டி தூள்",
      subEn: "Fine Granular Karuppatti Powder",
      subTa: "சுத்தமான பனங்கருப்பட்டி தூள்",
      highlightEn: "Finely powdered palm jaggery that dissolves effortlessly in warm drinks and traditional recipes.",
      highlightTa: "காபி, தேநீர் மற்றும் பாயாசத்தில் எளிதாக கரையும் தூய பனங்கருப்பட்டி தூள்.",
      image: "/images/products/palm-jaggery-powder.jpg",
      qualityEn: "₹100 / kg • ₹50 / ½ kg",
      qualityTa: "₹100 / 1 கிலோ • ₹50 / அரை கிலோ",
    },
    {
      id: "jaggery-powder",
      nameEn: "Country Sugar",
      nameTa: "நாட்டு சர்க்கரை",
      subEn: "Unrefined Cane Naattu Sakkarai",
      subTa: "சுத்தமான கரும்பு நாட்டு சர்க்கரை",
      highlightEn: "Sun-dried unrefined cane sugar retaining natural molasses, iron, and calcium.",
      highlightTa: "ரசாயன கலப்பில்லாமல் கரும்பு சாற்றில் இருந்து தயாரிக்கப்பட்ட இயற்கை நாட்டு சர்க்கரை.",
      image: "/images/products/jaggery-powder.jpg",
      qualityEn: "₹110 / kg • ₹60 / ½ kg • ₹30 / ¼ kg",
      qualityTa: "₹110 / 1 கிலோ • ₹60 / அரை கிலோ • ₹30 / கால் கிலோ",
    },
    {
      id: "groundnut-oil",
      nameEn: "Groundnut Oil",
      nameTa: "கடலை எண்ணெய்",
      subEn: "Wood-Pressed Marachekku Kadalai Ennai",
      subTa: "வாகை மரச்செக்கு கடலை எண்ணெய்",
      highlightEn: "Cold-pressed below 45°C in traditional Vaagai wooden chekkus. Unrefined & unbleached.",
      highlightTa: "பாரம்பரிய வாகை மரச்செக்கில் பிழியப்பட்ட தூய கடலை எண்ணெய்.",
      image: "/images/products/groundnut-oil.jpg",
      qualityEn: "₹250 / Litre • ₹125 / 500ml • ₹1250 / 5 Litre",
      qualityTa: "₹250 / 1 லிட்டர் • ₹125 / 500ml • ₹1250 / 5 லிட்டர்",
    },
    {
      id: "sesame-oil",
      nameEn: "Sesame Oil (Gingelly Oil)",
      nameTa: "நல்லெண்ணெய்",
      subEn: "Traditional Chekku Nalla Ennai",
      subTa: "பனைவெல்லம் சேர்த்த நல்லெண்ணெய்",
      highlightEn: "Native black sesame seeds slowly crushed with pure palm jaggery for authentic aroma.",
      highlightTa: "நாட்டு கருப்பு எள்ளுடன் தூய பனைவெல்லம் சேர்த்து பிழியப்பட்ட மரச்செக்கு நல்லெண்ணெய்.",
      image: "/images/products/sesame-oil.jpg",
      qualityEn: "₹330 / Litre • ₹175 / 500ml • ₹1599 / 5 Litre",
      qualityTa: "₹330 / 1 லிட்டர் • ₹175 / 500ml • ₹1599 / 5 லிட்டர்",
    },
    {
      id: "coconut-oil",
      nameEn: "Coconut Oil",
      nameTa: "தேங்காய் எண்ணெய்",
      subEn: "Sulphur-Free Sun-Dried Copra Oil",
      subTa: "கந்தகம் அற்ற கொப்பரை தேங்காய் எண்ணெய்",
      highlightEn: "100% sulphur-free copra cold-pressed without synthetic bleaches. Rich in natural lauric acid.",
      highlightTa: "இயற்கையாக உலர்த்தப்பட்ட கந்தகமில்லா கொப்பரையில் இருந்து எடுக்கப்படும் தேங்காய் எண்ணெய்.",
      image: "/images/products/coconut-oil.jpg",
      qualityEn: "₹380 / Litre • ₹190 / 500ml",
      qualityTa: "₹380 / 1 லிட்டர் • ₹190 / 500ml",
    },
    {
      id: "lamp-oil",
      nameEn: "Lamp Oil",
      nameTa: "விளக்கு எண்ணெய்",
      subEn: "Traditional Vilakku Ennai",
      subTa: "பூஜை மற்றும் தீபம் ஏற்றும் எண்ணெய்",
      highlightEn: "Pure traditional pooja lamp oil formulated for a bright, steady, low-soot sacred flame.",
      highlightTa: "தினசரி பூஜை மற்றும் கோவில் தீபங்களுக்கு ஏற்ற புகையற்ற பிரகாசமான விளக்கு எண்ணெய்.",
      image: "/images/products/deepam-oil.jpg",
      qualityEn: "₹300 / Litre • ₹150 / 500ml • ₹80 / 250ml",
      qualityTa: "₹300 / 1 லிட்டர் • ₹150 / 500ml • ₹80 / 250ml",
    },
    {
      id: "mustard-oil",
      nameEn: "Mustard Oil",
      nameTa: "கடுகு எண்ணெய்",
      subEn: "Cold-Pressed Kadugu Ennai",
      subTa: "மரச்செக்கு கார கடுகு எண்ணெய்",
      highlightEn: "Extracted from high-grade black mustard seeds at low temperatures. Ideal for pickles and curries.",
      highlightTa: "உயர்தர கருங்கடுகு விதைகளை மரச்செக்கில் பிழிந்து வடிக்கப்பட்ட சுத்தமான கடுகு எண்ணெய்.",
      image: "/images/products/mustard-oil.jpg",
      qualityEn: "₹250 / Litre • ₹125 / 500ml • ₹65 / 250ml",
      qualityTa: "₹250 / 1 லிட்டர் • ₹125 / 500ml • ₹65 / 250ml",
    },
    {
      id: "neem-oil",
      nameEn: "Neem Oil",
      nameTa: "வேப்ப எண்ணெய்",
      subEn: "Cold-Pressed Veppennai",
      subTa: "சுத்தமான மரச்செக்கு வேப்பெண்ணெய்",
      highlightEn: "Extracted from native sun-dried neem seeds without solvents. Ideal for organic farming & herbal care.",
      highlightTa: "நாட்டு வேப்பங்கொட்டைகளை மரச்செக்கில் பிழிந்து தயாரிக்கப்பட்ட தூய வேப்பெண்ணெய்.",
      image: "/images/products/neem-oil.jpg",
      qualityEn: "₹300 / Litre • ₹150 / 500ml • ₹80 / 250ml",
      qualityTa: "₹300 / 1 லிட்டர் • ₹150 / 500ml • ₹80 / 250ml",
    },
    {
      id: "mahua-oil",
      nameEn: "Mahua Oil (Iluppai Oil)",
      nameTa: "இலுப்பை எண்ணெய்",
      subEn: "Cold-Pressed Iluppai Ennai",
      subTa: "பாரம்பரிய மரச்செக்கு இலுப்பை எண்ணெய்",
      highlightEn: "Pressed from wild mahua (iluppai) seeds in wooden chekkus for sacred lamps and traditional care.",
      highlightTa: "காட்டு இலுப்பை விதைகளை பாரம்பரிய மரச்செக்கில் பிழிந்து எடுக்கப்பட்ட சுத்தமான இலுப்பை எண்ணெய்.",
      image: "/images/products/mahua-oil.jpg",
      qualityEn: "₹260 / Litre • ₹130 / 500ml • ₹70 / 250ml",
      qualityTa: "₹260 / 1 லிட்டர் • ₹130 / 500ml • ₹70 / 250ml",
    },
    {
      id: "thovuram-parupu",
      nameEn: "Toor Dal (Pigeon Peas)",
      nameTa: "துவரம் பருப்பு",
      subEn: "Unpolished Thuvaram Paruppu",
      subTa: "பாலீஷ் செய்யாத நாட்டு துவரம் பருப்பு",
      highlightEn: "Zero oil or talc-polished native pigeon peas that cook fast with rich authentic sambar aroma.",
      highlightTa: "எண்ணெய் அல்லது நீர் பாலிஷ் பூசப்படாத தூய நாட்டு துவரம் பருப்பு.",
      image: "/images/products/thuvaram-paruppu.jpg",
      qualityEn: "₹170 / kg • ₹85 / ½ kg • ₹45 / ¼ kg",
      qualityTa: "₹170 / 1 கிலோ • ₹85 / அரை கிலோ • ₹45 / கால் கிலோ",
    },
    {
      id: "kadala-parupu",
      nameEn: "Chana Dal (Bengal Gram)",
      nameTa: "கடலைப் பருப்பு",
      subEn: "Unpolished Kadalai Paruppu",
      subTa: "பாலீஷ் செய்யாத நாட்டு கடலைப் பருப்பு",
      highlightEn: "Naturally milled, unpolished Bengal gram split lentils packed with plant protein.",
      highlightTa: "நாட்டு கொண்டைக்கடலையிலிருந்து உடைக்கப்பட்ட இயற்கை கடலைப் பருப்பு.",
      image: "/images/products/kadala-paruppu.jpg",
      qualityEn: "₹140 / kg • ₹70 / ½ kg • ₹35 / ¼ kg",
      qualityTa: "₹140 / 1 கிலோ • ₹70 / அரை கிலோ • ₹35 / கால் கிலோ",
    },
    {
      id: "pasi-parupu",
      nameEn: "Moong Dal (Green Gram)",
      nameTa: "பாசிப் பருப்பு",
      subEn: "Unpolished Paasi Paruppu",
      subTa: "சுத்தமான நாட்டு பாசிப் பருப்பு",
      highlightEn: "Golden split green gram lentils, exceptionally light on digestion for Ven Pongal & payasam.",
      highlightTa: "செரிமானத்திற்கு மிகவும் எளிதான சுத்தமான பாசிப் பருப்பு.",
      image: "/images/products/paasi-paruppu.jpg",
      qualityEn: "₹160 / kg • ₹80 / ½ kg • ₹40 / ¼ kg",
      qualityTa: "₹160 / 1 கிலோ • ₹80 / அரை கிலோ • ₹40 / கால் கிலோ",
    },
    {
      id: "olutham-parupu",
      nameEn: "Urad Dal (Black Gram)",
      nameTa: "உளுந்தம் பருப்பு",
      subEn: "Unpolished Uluntham Paruppu",
      subTa: "பாரம்பரிய உளுந்தம் பருப்பு",
      highlightEn: "Handpicked native split urad dal for extra-fluffy idlis and crisp golden medu vadas.",
      highlightTa: "அதிக மாவு பொங்கும் தன்மை கொண்ட அசல் நாட்டு உளுந்தம் பருப்பு.",
      image: "/images/products/ulutham-paruppu.jpg",
      qualityEn: "₹170 / kg • ₹85 / ½ kg • ₹45 / ¼ kg",
      qualityTa: "₹170 / 1 கிலோ • ₹85 / அரை கிலோ • ₹45 / கால் கிலோ",
    },
  ];

  // Duplicated list for seamless infinite loop from left to right
  const SLIDE_ITEMS = [...PRODUCTS, ...PRODUCTS];

  return (
    <section
      className="hero-full-view-section"
      style={{
        position: "relative",
        backgroundColor: "#FFFFFF",
        width: "100%",
        overflowX: "hidden",
        paddingTop: "16px",
        paddingBottom: "24px",
        borderBottom: "1px solid #EBE5D8",
      }}
    >
      {/* FULL-VIEW AUTOMATIC MOVING SLIDE (FROM LEFT TO RIGHT • NO ARROWS) */}
      <div
        className="hero-auto-slide-container"
        style={{
          width: "100%",
          position: "relative",
          overflow: "hidden",
          paddingTop: "6px",
          paddingBottom: "12px",
        }}
      >
        {/* Soft edge fade masks for seamless horizontal flow */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            bottom: 0,
            width: "60px",
            background: "linear-gradient(to right, #FFFFFF 10%, rgba(255, 255, 255, 0) 100%)",
            zIndex: 4,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            bottom: 0,
            width: "60px",
            background: "linear-gradient(to left, #FFFFFF 10%, rgba(255, 255, 255, 0) 100%)",
            zIndex: 4,
            pointerEvents: "none",
          }}
        />

        {/* Continuous Left-to-Right Moving Sliding Track */}
        <div
          className="hero-continuous-moving-track"
          style={{
            display: "flex",
            width: "max-content",
            animation: "slideLeftToRight 90s linear infinite",
            willChange: "transform",
          }}
        >
          {SLIDE_ITEMS.map((product, idx) => (
            <div
              key={`${product.id}-${idx}`}
              className="hero-product-slide-card"
              style={{
                width: "350px",
                flexShrink: 0,
                marginRight: "22px",
                backgroundColor: "#FFFFFF",
                borderRadius: "22px",
                border: "1.5px solid #EBE5D8",
                boxShadow: "0 10px 30px rgba(20, 22, 18, 0.06)",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
              }}
            >
              {/* Product Bottle & Nature Image Stage */}
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "1 / 1",
                  backgroundColor: "#FFFFFF",
                  overflow: "hidden",
                }}
              >
                <img
                  src={product.image}
                  alt={product.nameEn}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                  loading="lazy"
                />

                {/* Subtle bottom gradient on image */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(20, 22, 18, 0.55) 0%, rgba(20, 22, 18, 0) 35%)",
                    pointerEvents: "none",
                  }}
                />

                {/* Bottom title overlay on image */}
                <div
                  style={{
                    position: "absolute",
                    bottom: "14px",
                    left: "16px",
                    right: "16px",
                    color: "#FFFFFF",
                    zIndex: 2,
                  }}
                >
                  <div
                    className="font-serif"
                    style={{
                      fontSize: "18px",
                      fontWeight: 700,
                      lineHeight: 1.2,
                      textShadow: "0 2px 6px rgba(0,0,0,0.6)",
                    }}
                  >
                    {isTa ? product.nameTa : product.nameEn}
                  </div>
                </div>
              </div>

              {/* Card Body: Details & Nature Highlight */}
              <div
                style={{
                  padding: "16px 18px 18px 18px",
                  display: "flex",
                  flexDirection: "column",
                  flex: 1,
                  justifyContent: "space-between",
                  backgroundColor: "#FFFFFF",
                }}
              >
                <div>
                  {/* Category / Sub-heading */}
                  <span
                    style={{
                      fontSize: "10.5px",
                      fontWeight: 700,
                      color: "#9E6F1B",
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      display: "block",
                      marginBottom: "4px",
                    }}
                  >
                    {isTa ? product.subTa : product.subEn}
                  </span>

                  {/* Highlight text */}
                  <p
                    style={{
                      fontSize: "12.5px",
                      lineHeight: 1.55,
                      color: "#555750",
                      margin: 0,
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {isTa ? product.highlightTa : product.highlightEn}
                  </p>
                </div>

                {/* Pure Quality Check */}
                <div
                  style={{
                    marginTop: "12px",
                    paddingTop: "10px",
                    borderTop: "1px solid #F0ECE4",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    fontSize: "11px",
                    fontWeight: 600,
                    color: "#166534",
                  }}
                >
                  <span style={{ fontSize: "13px" }}>✓</span>
                  <span>{isTa ? product.qualityTa : product.qualityEn}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        /* Smooth continuous scroll from left to right */
        @keyframes slideLeftToRight {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }

        .hero-continuous-moving-track:hover {
          animation-play-state: paused;
        }

        @media (max-width: 768px) {
          .hero-product-slide-card {
            width: 290px !important;
            margin-right: 14px !important;
          }
        }
      `}</style>
    </section>
  );
}
