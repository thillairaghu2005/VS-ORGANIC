"use client";

import React from "react";
import { LanguageProvider } from "@/context/LanguageContext";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";
import LanguageSelectModal from "@/components/LanguageSelectModal";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SignatureProducts from "@/components/SignatureProducts";
import ProductCatalog from "@/components/ProductCatalog";
import DualPromoBanners from "@/components/DualPromoBanners";
import BranchesSection from "@/components/BranchesSection";
import OrganicFamilySection from "@/components/OrganicFamilySection";
import ReviewsSection from "@/components/ReviewsSection";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";

function HomeContent() {
  return (
    <main
      className="main-page-wrapper"
      style={{
        minHeight: "100vh",
        position: "relative",
        backgroundColor: "#FFFFFF",
        width: "100%",
        maxWidth: "100vw",
        overflowX: "hidden",
      }}
    >
      <a className="skip-link" href="#main-content">Skip to product catalogue</a>
      {/* Entry Language Prompt Modal (தமிழ் vs English) */}
      <LanguageSelectModal />

      {/* 1. Header / Navigation Bar with WhatsApp Ordering */}
      <Navbar />

      {/* 2. Hero Section: Full-View Automatic Moving Slide of All 15 Products */}
      <Hero />

      {/* 2.5 Signature Products Showcase */}
      <SignatureProducts />

      {/* 3. Product Catalog with Direct WhatsApp Ordering for All 15 Products */}
      <div id="main-content"><ProductCatalog /></div>

      {/* 4. Dual Promo Banners */}
      <DualPromoBanners />

      {/* 5. 9 Branches Network (Chennai, TN & Bengaluru) */}
      <BranchesSection />

      {/* 5.25 Our Organic Family Stats */}
      <OrganicFamilySection />

      {/* 5.5 Customer Reviews */}
      <ReviewsSection />

      {/* 6. Comprehensive Footer with Direct WhatsApp Desk */}
      <Footer />

      {/* 7. Bottom Floating & Mobile WhatsApp Order Pill */}
      <FloatingCTA />

      {/* Slide-over Order Cart Drawer */}
      <CartDrawer />

      <style jsx global>{`
        @media (max-width: 768px) {
          .main-page-wrapper {
            padding-bottom: 64px !important;
          }
        }
      `}</style>
    </main>
  );
}

export default function Home() {
  return (
    <LanguageProvider>
      <CartProvider>
        <HomeContent />
      </CartProvider>
    </LanguageProvider>
  );
}
