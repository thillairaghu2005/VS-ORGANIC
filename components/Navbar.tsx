"use client";

import React, { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import SearchModal from "./SearchModal";
import { createGeneralEnquiryUrl } from "@/lib/whatsapp";
import {
  Search,
  Menu,
  X,
  ChevronDown,
  Phone,
  Droplets,
  Package,
  Store,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  ShoppingCart,
} from "lucide-react";

interface NavbarProps {
  onOpenEnquiry?: (defaultProduct?: string) => void;
}

export default function Navbar({ onOpenEnquiry }: NavbarProps = {}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [categoriesDropdown, setCategoriesDropdown] = useState(false);
  const [sizesDropdown, setSizesDropdown] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { language, setLanguage } = useLanguage();
  const { totalItems, openCart } = useCart();
  const isTa = language === "ta";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Top Dispatch & Notification Strip */}
      <div
        style={{
          backgroundColor: "#181915",
          color: "#EAE7DF",
          padding: "7px 24px",
          fontSize: "11px",
          fontFamily: "var(--font-inter)",
          letterSpacing: "0.04em",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        {/* Desktop Notification Content */}
        <div className="top-strip-desktop" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                backgroundColor: "#25D366",
                display: "inline-block",
              }}
            />
            {isTa
              ? "10 கிளைகளில் நேரடி மரச்செக்கு எண்ணெய் விநியோகம் • பெங்களூரு & தென் இந்தியா"
              : "Direct Wood-Pressed Chekku Supply Across 10 Regional Branches • Bengaluru & South India"}
          </span>
          <span style={{ color: "#7A7870", display: "inline-block" }}>|</span>
          <span style={{ color: "#D49C36", fontWeight: 700 }}>
            {isTa
              ? "தரத்தை நம்புங்கள். நியாயமான விலையைப் பெறுங்கள்."
              : "Quality You Trust. Prices You Deserve."}
          </span>
        </div>

        <div className="top-strip-desktop" style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <a
            href="tel:9150766377"
            style={{
              color: "#EAE7DF",
              textDecoration: "none",
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              gap: "5px",
            }}
          >
            <Phone size={12} strokeWidth={2} color="#D49C36" />
            <span>9150766377</span>
          </a>
          <span style={{ color: "#4A4944" }}>•</span>
          <a
            href="tel:9655336376"
            style={{ color: "#EAE7DF", textDecoration: "none", fontWeight: 600 }}
          >
            9655336376
          </a>
        </div>

        {/* Mobile Single-Line Clean Strip */}
        <div
          className="top-strip-mobile"
          style={{
            display: "none",
            width: "100%",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "11px",
          }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: "6px", color: "#EAE7DF", fontWeight: 600 }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#25D366" }} />
            {isTa ? "10 கிளைகள் நேரடி சப்ளை" : "10 Hubs Direct Supply"}
          </span>
          <a
            href="tel:9150766377"
            style={{
              color: "#D49C36",
              fontWeight: 700,
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
          >
            <Phone size={11} strokeWidth={2.2} />
            <span>9150766377</span>
          </a>
        </div>
      </div>

      {/* Main Header / Navigation */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 60,
          backgroundColor: "#FFFFFF",
          borderBottom: scrolled ? "1px solid #ECE7DD" : "1px solid #F0EEE9",
          boxShadow: scrolled ? "0 4px 20px rgba(0, 0, 0, 0.04)" : "none",
          transition: "all 0.25s ease",
          paddingTop: "12px",
          paddingBottom: "12px",
          width: "100%",
        }}
      >
        <div
          className="navbar-container"
          style={{
            maxWidth: "1360px",
            width: "100%",
            margin: "0 auto",
            paddingLeft: "24px",
            paddingRight: "24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "18px",
            boxSizing: "border-box",
          }}
        >
          {/* Logo / Brand Name */}
          <a
            href="#"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              textDecoration: "none",
              flexShrink: 0,
            }}
          >
            <img
              src="/images/products/Logo.PNG"
              alt="VS Organic Logo"
              style={{
                width: "40px",
                height: "40px",
                objectFit: "contain",
                borderRadius: "50%",
                flexShrink: 0,
              }}
            />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                className="font-serif"
                style={{
                  fontSize: "clamp(18px, 3.2vw, 23px)",
                  letterSpacing: "0.04em",
                  color: "#141612",
                  fontWeight: 700,
                  lineHeight: 1.05,
                  whiteSpace: "nowrap",
                }}
              >
                VS ORGANIC
              </span>
              <span
                className="font-inter"
                style={{
                  fontSize: "8.5px",
                  letterSpacing: "0.18em",
                  color: "#9E6F1B",
                  textTransform: "uppercase",
                  fontWeight: 700,
                  marginTop: "2px",
                  whiteSpace: "nowrap",
                }}
              >
                CHEKKU OILS • EST. 2018
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav
            style={{
              display: "none",
              alignItems: "center",
              gap: "clamp(12px, 1.4vw, 22px)",
              flexWrap: "nowrap",
            }}
            className="desktop-nav-container"
          >
            {/* 1. HOME */}
            <a
              href="#"
              className="nav-link"
              style={{
                fontSize: "12px",
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "#141612",
                textDecoration: "none",
                position: "relative",
                padding: "8px 0",
                borderBottom: "2px solid #9E6F1B",
                whiteSpace: "nowrap",
              }}
            >
              {isTa ? "முகப்பு" : "HOME"}
            </a>

            {/* 2. CATEGORIES ORGANIZED MEGA DROPDOWN */}
            <div
              style={{ position: "relative" }}
              onMouseEnter={() => setCategoriesDropdown(true)}
              onMouseLeave={() => setCategoriesDropdown(false)}
            >
              <a
                href="#products"
                className="nav-link"
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: categoriesDropdown ? "#9E6F1B" : "#3D4039",
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  padding: "8px 0",
                  whiteSpace: "nowrap",
                  cursor: "pointer",
                  transition: "color 0.2s",
                }}
              >
                <span>{isTa ? "பிரிவுகள்" : "CATEGORIES"}</span>
                <ChevronDown
                  size={13}
                  strokeWidth={2.2}
                  style={{
                    transform: categoriesDropdown ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.2s",
                  }}
                />
              </a>

              {/* ORGANIZED CATEGORIES MEGA MENU */}
              {categoriesDropdown && (
                <div
                  style={{
                    position: "absolute",
                    top: "100%",
                    left: "-120px",
                    paddingTop: "8px",
                    zIndex: 80,
                  }}
                >
                  <div
                    style={{
                      backgroundColor: "#FFFFFF",
                      borderRadius: "18px",
                      boxShadow: "0 20px 50px rgba(0,0,0,0.12)",
                      border: "1px solid #EBE7DF",
                      padding: "24px 28px",
                      minWidth: "700px",
                      display: "grid",
                      gridTemplateColumns: "1.25fr 1.25fr 1fr",
                      gap: "28px",
                    }}
                  >
                    {/* Category Column 1: Chekku Oils */}
                    <div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          marginBottom: "12px",
                          paddingBottom: "8px",
                          borderBottom: "1px solid #F0EEE9",
                        }}
                      >
                        <span
                          style={{
                            width: "28px",
                            height: "28px",
                            borderRadius: "50%",
                            backgroundColor: "#FAF4E8",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#9E6F1B",
                          }}
                        >
                          <Droplets size={15} strokeWidth={2} />
                        </span>
                        <div>
                          <h4
                            style={{
                              fontSize: "12px",
                              fontWeight: 700,
                              letterSpacing: "0.08em",
                              textTransform: "uppercase",
                              color: "#141612",
                              margin: 0,
                            }}
                          >
                            {isTa ? "மரச்செக்கு எண்ணெய்கள் (7)" : "CHEKKU OILS (7)"}
                          </h4>
                          <span style={{ fontSize: "10px", color: "#9E6F1B", fontWeight: 600 }}>
                            100% Cold Wood-Pressed
                          </span>
                        </div>
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", gap: "6px", maxHeight: "320px", overflowY: "auto" }}>
                        <a
                          href="#groundnut-oil"
                          onClick={() => setCategoriesDropdown(false)}
                          className="mega-item"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            textDecoration: "none",
                            padding: "5px 8px",
                            borderRadius: "8px",
                            transition: "background 0.2s",
                          }}
                        >
                          <span style={{ fontSize: "12.5px", fontWeight: 600, color: "#141612" }}>
                            {isTa ? "மரச்செக்கு கடலை எண்ணெய்" : "Groundnut Oil"}
                          </span>
                          <span style={{ fontSize: "10.5px", color: "#84877E" }}>
                            250ml, 500ml, 1L, 5L & 15kg Tin
                          </span>
                        </a>

                        <a
                          href="#sesame-oil"
                          onClick={() => setCategoriesDropdown(false)}
                          className="mega-item"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            textDecoration: "none",
                            padding: "5px 8px",
                            borderRadius: "8px",
                            transition: "background 0.2s",
                          }}
                        >
                          <span style={{ fontSize: "12.5px", fontWeight: 600, color: "#141612" }}>
                            {isTa ? "மரச்செக்கு நல்லெண்ணெய்" : "Sesame / Gingelly Oil"}
                          </span>
                          <span style={{ fontSize: "10.5px", color: "#84877E" }}>
                            Black Til with Palm Jaggery
                          </span>
                        </a>

                        <a
                          href="#coconut-oil"
                          onClick={() => setCategoriesDropdown(false)}
                          className="mega-item"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            textDecoration: "none",
                            padding: "5px 8px",
                            borderRadius: "8px",
                            transition: "background 0.2s",
                          }}
                        >
                          <span style={{ fontSize: "12.5px", fontWeight: 600, color: "#141612" }}>
                            {isTa ? "மரச்செக்கு தேங்காய் எண்ணெய்" : "Pure Coconut Oil"}
                          </span>
                          <span style={{ fontSize: "10.5px", color: "#84877E" }}>
                            Sulphur-Free Sun Dried Copra
                          </span>
                        </a>

                        <a
                          href="#castor-oil"
                          onClick={() => setCategoriesDropdown(false)}
                          className="mega-item"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            textDecoration: "none",
                            padding: "5px 8px",
                            borderRadius: "8px",
                            transition: "background 0.2s",
                          }}
                        >
                          <span style={{ fontSize: "12.5px", fontWeight: 600, color: "#141612" }}>
                            {isTa ? "மரச்செக்கு விளக்கெண்ணெய்" : "Pure Castor Oil"}
                          </span>
                          <span style={{ fontSize: "10.5px", color: "#84877E" }}>
                            Therapeutic • Body Cooling
                          </span>
                        </a>

                        <a
                          href="#mustard-oil"
                          onClick={() => setCategoriesDropdown(false)}
                          className="mega-item"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            textDecoration: "none",
                            padding: "5px 8px",
                            borderRadius: "8px",
                            transition: "background 0.2s",
                          }}
                        >
                          <span style={{ fontSize: "12.5px", fontWeight: 600, color: "#141612" }}>
                            {isTa ? "மரச்செக்கு கடுகு எண்ணெய்" : "Mustard Oil (Kachi Ghani)"}
                          </span>
                          <span style={{ fontSize: "10.5px", color: "#84877E" }}>
                            Pungent Cold Pressed
                          </span>
                        </a>

                        <a
                          href="#neem-oil"
                          onClick={() => setCategoriesDropdown(false)}
                          className="mega-item"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            textDecoration: "none",
                            padding: "5px 8px",
                            borderRadius: "8px",
                            transition: "background 0.2s",
                          }}
                        >
                          <span style={{ fontSize: "12.5px", fontWeight: 600, color: "#141612" }}>
                            {isTa ? "மரச்செக்கு வேப்பெண்ணெய்" : "Pure Neem Oil"}
                          </span>
                          <span style={{ fontSize: "10.5px", color: "#84877E" }}>
                            Organic Farm & Pest Control
                          </span>
                        </a>

                        <a
                          href="#deepam-oil"
                          onClick={() => setCategoriesDropdown(false)}
                          className="mega-item"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            textDecoration: "none",
                            padding: "5px 8px",
                            borderRadius: "8px",
                            transition: "background 0.2s",
                          }}
                        >
                          <span style={{ fontSize: "12.5px", fontWeight: 600, color: "#141612" }}>
                            {isTa ? "பஞ்ச தீபம் பூஜா எண்ணெய்" : "Deepam Pooja Oil"}
                          </span>
                          <span style={{ fontSize: "10.5px", color: "#84877E" }}>
                            5 Sacred Traditional Oils
                          </span>
                        </a>
                      </div>
                    </div>

                    {/* Category Column 2: Essentials & Sweeteners */}
                    <div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          marginBottom: "12px",
                          paddingBottom: "8px",
                          borderBottom: "1px solid #F0EEE9",
                        }}
                      >
                        <span
                          style={{
                            width: "28px",
                            height: "28px",
                            borderRadius: "50%",
                            backgroundColor: "#FAF4E8",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#9E6F1B",
                          }}
                        >
                          <Sparkles size={15} strokeWidth={2} />
                        </span>
                        <div>
                          <h4
                            style={{
                              fontSize: "12px",
                              fontWeight: 700,
                              letterSpacing: "0.08em",
                              textTransform: "uppercase",
                              color: "#141612",
                              margin: 0,
                            }}
                          >
                            {isTa ? "நெய் & இனிப்புகள் (4)" : "GHEE & SWEETENERS (4)"}
                          </h4>
                          <span style={{ fontSize: "10px", color: "#9E6F1B", fontWeight: 600 }}>
                            Traditional & Unrefined
                          </span>
                        </div>
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        <a
                          href="#pure-ghee"
                          onClick={() => setCategoriesDropdown(false)}
                          className="mega-item"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            textDecoration: "none",
                            padding: "5px 8px",
                            borderRadius: "8px",
                            transition: "background 0.2s",
                          }}
                        >
                          <span style={{ fontSize: "12.5px", fontWeight: 600, color: "#141612" }}>
                            {isTa ? "சுத்தமான பசு நெய்" : "Pure Desi Cow Ghee"}
                          </span>
                          <span style={{ fontSize: "10.5px", color: "#84877E" }}>
                            Granular Danedar • Glass Jars & Cans
                          </span>
                        </a>

                        <a
                          href="#jaggery-powder"
                          onClick={() => setCategoriesDropdown(false)}
                          className="mega-item"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            textDecoration: "none",
                            padding: "5px 8px",
                            borderRadius: "8px",
                            transition: "background 0.2s",
                          }}
                        >
                          <span style={{ fontSize: "12.5px", fontWeight: 600, color: "#141612" }}>
                            {isTa ? "நாட்டு சர்க்கரை / வெல்ல தூள்" : "Organic Jaggery Powder"}
                          </span>
                          <span style={{ fontSize: "10.5px", color: "#84877E" }}>
                            Nattu Sakkarai • Free-Flowing
                          </span>
                        </a>

                        <a
                          href="#palm-jaggery"
                          onClick={() => setCategoriesDropdown(false)}
                          className="mega-item"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            textDecoration: "none",
                            padding: "5px 8px",
                            borderRadius: "8px",
                            transition: "background 0.2s",
                          }}
                        >
                          <span style={{ fontSize: "12.5px", fontWeight: 600, color: "#141612" }}>
                            {isTa ? "பாரம்பரிய பனை வெல்லம் (கருப்பட்டி)" : "Palm Jaggery (Karupatti)"}
                          </span>
                          <span style={{ fontSize: "10.5px", color: "#84877E" }}>
                            Pure Udangudi Panai Neera
                          </span>
                        </a>

                        <a
                          href="#cane-jaggery"
                          onClick={() => setCategoriesDropdown(false)}
                          className="mega-item"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            textDecoration: "none",
                            padding: "5px 8px",
                            borderRadius: "8px",
                            transition: "background 0.2s",
                          }}
                        >
                          <span style={{ fontSize: "12.5px", fontWeight: 600, color: "#141612" }}>
                            {isTa ? "நாட்டு அச்சு வெல்லம்" : "Cane Jaggery (Achu Vellam)"}
                          </span>
                          <span style={{ fontSize: "10.5px", color: "#84877E" }}>
                            Solid Blocks • Chemical-Free
                          </span>
                        </a>
                      </div>
                    </div>

                    {/* Category Column 3: Farm Fresh Pulses */}
                    <div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          marginBottom: "12px",
                          paddingBottom: "8px",
                          borderBottom: "1px solid #F0EEE9",
                        }}
                      >
                        <span
                          style={{
                            width: "28px",
                            height: "28px",
                            borderRadius: "50%",
                            backgroundColor: "#FAF4E8",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#9E6F1B",
                          }}
                        >
                          <Package size={15} strokeWidth={2} />
                        </span>
                        <div>
                          <h4
                            style={{
                              fontSize: "12px",
                              fontWeight: 700,
                              letterSpacing: "0.08em",
                              textTransform: "uppercase",
                              color: "#141612",
                              margin: 0,
                            }}
                          >
                            {isTa ? "பருப்பு வகைகள் (4)" : "PULSES & DALS (4)"}
                          </h4>
                          <span style={{ fontSize: "10px", color: "#9E6F1B", fontWeight: 600 }}>
                            100% Unpolished & Pure
                          </span>
                        </div>
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        <a
                          href="#kadala-parupu"
                          onClick={() => setCategoriesDropdown(false)}
                          className="mega-item"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            textDecoration: "none",
                            padding: "5px 8px",
                            borderRadius: "8px",
                            transition: "background 0.2s",
                          }}
                        >
                          <span style={{ fontSize: "12.5px", fontWeight: 600, color: "#141612" }}>
                            {isTa ? "நாட்டு கடலை பருப்பு" : "Kadalai Paruppu (Chana Dal)"}
                          </span>
                          <span style={{ fontSize: "10.5px", color: "#84877E" }}>
                            Crispy Vadai & High Protein
                          </span>
                        </a>

                        <a
                          href="#thovuram-parupu"
                          onClick={() => setCategoriesDropdown(false)}
                          className="mega-item"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            textDecoration: "none",
                            padding: "5px 8px",
                            borderRadius: "8px",
                            transition: "background 0.2s",
                          }}
                        >
                          <span style={{ fontSize: "12.5px", fontWeight: 600, color: "#141612" }}>
                            {isTa ? "நாட்டு துவரம் பருப்பு" : "Thuvaram Paruppu (Toor Dal)"}
                          </span>
                          <span style={{ fontSize: "10.5px", color: "#84877E" }}>
                            Aromatic Sambar • Zero Polish
                          </span>
                        </a>

                        <a
                          href="#olutham-parupu"
                          onClick={() => setCategoriesDropdown(false)}
                          className="mega-item"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            textDecoration: "none",
                            padding: "5px 8px",
                            borderRadius: "8px",
                            transition: "background 0.2s",
                          }}
                        >
                          <span style={{ fontSize: "12.5px", fontWeight: 600, color: "#141612" }}>
                            {isTa ? "நாட்டு உளுத்தம் பருப்பு" : "Ulutham Paruppu (Urad Dal)"}
                          </span>
                          <span style={{ fontSize: "10.5px", color: "#84877E" }}>
                            High Fluff • Soft Idlis
                          </span>
                        </a>

                        <a
                          href="#pasi-parupu"
                          onClick={() => setCategoriesDropdown(false)}
                          className="mega-item"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            textDecoration: "none",
                            padding: "5px 8px",
                            borderRadius: "8px",
                            transition: "background 0.2s",
                          }}
                        >
                          <span style={{ fontSize: "12.5px", fontWeight: 600, color: "#141612" }}>
                            {isTa ? "நாட்டு பாசிப் பருப்பு" : "Paasi Paruppu (Moong Dal)"}
                          </span>
                          <span style={{ fontSize: "10.5px", color: "#84877E" }}>
                            Easy to Digest • Ven Pongal
                          </span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 3. CHEKKU OILS DIRECT LINK */}
            <a
              href="#products"
              className="nav-link"
              style={{
                fontSize: "12px",
                fontWeight: 500,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "#3D4039",
                textDecoration: "none",
                padding: "8px 0",
                whiteSpace: "nowrap",
                transition: "color 0.2s",
              }}
            >
              {isTa ? "மரச்செக்கு எண்ணெய்கள்" : "CHEKKU OILS"}
            </a>

            {/* 5. WHATSAPP ORDER */}
            <a
              href={createGeneralEnquiryUrl(isTa ? "ta" : "en")}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link"
              style={{
                fontSize: "12px",
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "#166534",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "5px",
                padding: "8px 0",
                whiteSpace: "nowrap",
                transition: "color 0.2s",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#166534">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
              <span>{isTa ? "வாட்ஸ்அப் ஆர்டர்" : "WHATSAPP ORDER"}</span>
            </a>

            {/* 6. 10 BRANCHES */}
            <a
              href="#branches"
              className="nav-link"
              style={{
                fontSize: "12px",
                fontWeight: 500,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "#3D4039",
                textDecoration: "none",
                padding: "8px 0",
                whiteSpace: "nowrap",
                transition: "color 0.2s",
              }}
            >
              {isTa ? "10 கிளைகள்" : "10 BRANCHES"}
            </a>

            {/* 7. CONTACT */}
            <a
              href="#contact"
              className="nav-link"
              style={{
                fontSize: "12px",
                fontWeight: 500,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "#3D4039",
                textDecoration: "none",
                padding: "8px 0",
                whiteSpace: "nowrap",
                transition: "color 0.2s",
              }}
            >
              {isTa ? "தொடர்பு" : "CONTACT"}
            </a>
          </nav>

          {/* Right Utility Icons (Search, Language, Cart, Mobile Menu) */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              flexShrink: 0,
            }}
          >
            {/* Search Trigger Button */}
            <button
              onClick={() => setSearchOpen(true)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#141612",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                transition: "background 0.2s",
              }}
              title="Search products (Ctrl+K)"
              aria-label="Search products"
            >
              <Search size={19} strokeWidth={1.8} />
            </button>

            {/* Language Switcher Pill */}
            <button
              onClick={() => setLanguage(isTa ? "en" : "ta")}
              className="lang-toggle-btn"
              title="Toggle Language / மொழி மாற்றம்"
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "5px 12px",
                borderRadius: "20px",
                backgroundColor: "#FAF7F2",
                border: "1px solid #ECE7DD",
                color: "#141612",
                fontSize: "11px",
                fontWeight: 700,
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              {isTa ? "English" : "தமிழ்"}
            </button>

            {/* Cart Drawer Trigger Button */}
            <button
              type="button"
              onClick={openCart}
              style={{
                position: "relative",
                backgroundColor: "#FAF7F2",
                border: "1px solid #ECE7DD",
                cursor: "pointer",
                color: "#141612",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                transition: "transform 0.2s, background-color 0.2s",
              }}
              title={isTa ? "கார்ட் பார்க்க" : "Open Cart"}
              aria-label={isTa ? "கார்ட் பார்க்க" : "Open Cart"}
            >
              <ShoppingCart size={18} strokeWidth={1.9} />
              {totalItems > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: "-4px",
                    right: "-4px",
                    minWidth: "18px",
                    height: "18px",
                    padding: "0 4px",
                    borderRadius: "999px",
                    backgroundColor: "#166534",
                    color: "#FFFFFF",
                    fontSize: "10px",
                    fontWeight: 800,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "2px solid #FFFFFF",
                    boxSizing: "border-box",
                  }}
                >
                  {totalItems}
                </span>
              )}
            </button>

            {/* WhatsApp Direct Order Action Button */}
            <a
              href={createGeneralEnquiryUrl(isTa ? "ta" : "en")}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                position: "relative",
                backgroundColor: "#F2F8F4",
                border: "1px solid #C2DEC9",
                cursor: "pointer",
                color: "#166534",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                textDecoration: "none",
                transition: "transform 0.2s, background-color 0.2s",
              }}
              title={isTa ? "வாட்ஸ்அப் ஆர்டர்" : "Order on WhatsApp"}
              aria-label="Order on WhatsApp"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
            </a>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "6px",
                color: "#141612",
              }}
              className="mobile-hamburger"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? (
                <X size={22} strokeWidth={2} />
              ) : (
                <Menu size={22} strokeWidth={2} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu with Organized Categories */}
        {mobileMenuOpen && (
          <div
            style={{
              backgroundColor: "#FFFFFF",
              borderTop: "1px solid #ECE7DD",
              padding: "20px 24px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              maxHeight: "80vh",
              overflowY: "auto",
            }}
          >
            <a
              href="#"
              onClick={() => setMobileMenuOpen(false)}
              style={{
                fontSize: "14px",
                fontWeight: 700,
                color: "#141612",
                textDecoration: "none",
              }}
            >
              {isTa ? "முகப்பு" : "HOME"}
            </a>

            {/* Mobile Category Block: Chekku Oils */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  color: "#9E6F1B",
                  textTransform: "uppercase",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <Droplets size={14} strokeWidth={2} />
                <span>{isTa ? "மரச்செக்கு எண்ணெய்கள்" : "CHEKKU OILS"}</span>
              </span>
              <div style={{ paddingLeft: "10px", display: "flex", flexDirection: "column", gap: "6px" }}>
                <a
                  href="#groundnut-oil"
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ fontSize: "13px", color: "#3D4039", textDecoration: "none" }}
                >
                  {isTa ? "கடலை எண்ணெய் (500ml, 1L, 5L, 16L)" : "Groundnut Oil (500ml, 1L, 5L, 16L)"}
                </a>
                <a
                  href="#sesame-oil"
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ fontSize: "13px", color: "#3D4039", textDecoration: "none" }}
                >
                  {isTa ? "நல்லெண்ணெய் (பனைவெல்லம்)" : "Sesame Oil (Gingelly)"}
                </a>
                <a
                  href="#coconut-oil"
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ fontSize: "13px", color: "#3D4039", textDecoration: "none" }}
                >
                  {isTa ? "தேங்காய் எண்ணெய் (கொப்பரை)" : "Coconut Oil (Sulphur-Free)"}
                </a>
              </div>
            </div>

            {/* Mobile Category Block: Essentials & Sweeteners */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  color: "#9E6F1B",
                  textTransform: "uppercase",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <Sparkles size={14} strokeWidth={2} />
                <span>{isTa ? "நெய் & இயற்கை வெல்லம்" : "GHEE & SWEETENERS"}</span>
              </span>
              <div style={{ paddingLeft: "10px", display: "flex", flexDirection: "column", gap: "6px" }}>
                <a
                  href="#pure-ghee"
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ fontSize: "13px", color: "#3D4039", textDecoration: "none" }}
                >
                  {isTa ? "தூய பசு நெய் (மணல் பதம்)" : "Pure Cow Ghee (Danedar)"}
                </a>
                <a
                  href="#jaggery-powder"
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ fontSize: "13px", color: "#3D4039", textDecoration: "none" }}
                >
                  {isTa ? "நாட்டு சர்க்கரை / வெல்ல தூள்" : "Organic Jaggery Powder"}
                </a>
                <a
                  href="#traditional-jaggery"
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ fontSize: "13px", color: "#3D4039", textDecoration: "none" }}
                >
                  {isTa ? "பாரம்பரிய அச்சு வெல்லம்" : "Traditional Achu Jaggery"}
                </a>
              </div>
            </div>

            {/* WhatsApp Direct Ordering & Branches */}
            <a
              href={createGeneralEnquiryUrl(isTa ? "ta" : "en")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              style={{
                fontSize: "13.5px",
                fontWeight: 700,
                color: "#166534",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <span>{isTa ? "வாட்ஸ்அப் நேரடி ஆர்டர்" : "WHATSAPP DIRECT ORDER"}</span>
            </a>

            <a
              href="#branches"
              onClick={() => setMobileMenuOpen(false)}
              style={{
                fontSize: "13.5px",
                fontWeight: 600,
                color: "#141612",
                textDecoration: "none",
              }}
            >
              {isTa ? "10 கிளைகள் (பெங்களூரு & தென் மாநிலங்கள்)" : "10 BRANCHES (BENGALURU & SOUTH INDIA)"}
            </a>

            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              style={{
                fontSize: "13.5px",
                fontWeight: 600,
                color: "#141612",
                textDecoration: "none",
              }}
            >
              {isTa ? "தொடர்பு கொள்ள" : "CONTACT US"}
            </a>

            {/* Quick Actions */}
            <div style={{ paddingTop: "12px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <a
                href={createGeneralEnquiryUrl(isTa ? "ta" : "en")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cta"
                style={{
                  width: "100%",
                  justifyContent: "center",
                  backgroundColor: "#F2F8F4",
                  color: "#166534",
                  border: "1px solid #C2DEC9",
                  gap: "8px",
                  fontWeight: 700,
                  fontSize: "13px",
                  textDecoration: "none",
                  padding: "10px 16px",
                  borderRadius: "8px",
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
                <span>{isTa ? "வாட்ஸ்அப் மூலம் ஆர்டர் செய்ய" : "Order on WhatsApp"}</span>
              </a>

              <a
                href="tel:9150766377"
                className="btn-cta btn-cta-secondary"
                style={{ width: "100%", justifyContent: "center", gap: "6px" }}
              >
                <Phone size={14} strokeWidth={2} />
                <span>9150766377</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Global CSS helper for responsive navigation */}
      <style jsx global>{`
        @media (max-width: 480px) {
          .navbar-container {
            padding-left: 14px !important;
            padding-right: 14px !important;
          }
        }
        @media (max-width: 640px) {
          .top-strip-desktop {
            display: none !important;
          }
          .top-strip-mobile {
            display: flex !important;
          }
        }
        @media (min-width: 1040px) {
          .desktop-nav-container {
            display: flex !important;
          }
          .mobile-hamburger {
            display: none !important;
          }
        }
        .nav-link:hover {
          color: #9E6F1B !important;
        }
        .mega-item:hover {
          background-color: #FAF7F2 !important;
        }
      `}</style>

      {/* Search Modal */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </>
  );
}
