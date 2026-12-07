"use client";

import React, { useState, useMemo } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { Package, SlidersHorizontal, LayoutGrid, ShoppingBag, Plus, Minus } from "lucide-react";
import { createProductOrderUrl } from "@/lib/whatsapp";

export interface ProductItem {
  id: string;
  nameEn: string;
  nameTa: string;
  category: "oil" | "essential" | "pulse";
  brand: string;
  brandTa: string;
  image: string;
  subEn: string;
  subTa: string;
  badge: string;
  badgeTa: string;
  badgeType: "black" | "discount" | "gold";
  rating: number;
  reviewCount: number;
  basePrice: number;
  sizes: {
    label: string;
    labelTa: string;
    price: number;
    originalPrice: number;
    packaging: string;
    sizeKey: "0.25kg" | "0.5kg" | "1kg";
  }[];
  taglineEn: string;
  taglineTa: string;
  descEn: string;
  descTa: string;
  packagingTypes: string[];
  specsEn: { label: string; value: string }[];
  specsTa: { label: string; value: string }[];
  wholesaleNotesEn: string;
  wholesaleNotesTa: string;
}

export const PRODUCTS_DATA: ProductItem[] = [
  // 1. PALM JAGGERY (KARUPPATTI)
  {
    id: "palm-jaggery",
    nameEn: "Palm Jaggery (Karuppatti)",
    nameTa: "கருப்பட்டி",
    category: "essential",
    brand: "VS Organic Heritage",
    brandTa: "வி.எஸ் பாரம்பரியம்",
    image: "/images/products/palm-jaggery.jpg",
    subEn: "Pure Udangudi Panai Karuppatti",
    subTa: "சுத்தமான பனை கருப்பட்டி",
    badge: "AUTHENTIC",
    badgeTa: "அசல் தரம்",
    badgeType: "black",
    rating: 5.0,
    reviewCount: 184,
    basePrice: 350,
    sizes: [
      { label: "1 kg", labelTa: "1 கிலோ", price: 350, originalPrice: 400, packaging: "Palm Leaf Pack", sizeKey: "1kg" },
      { label: "½ kg", labelTa: "அரை கிலோ (½ kg)", price: 175, originalPrice: 200, packaging: "Pack", sizeKey: "0.5kg" },
    ],
    taglineEn: "Traditional Palm Neera Block",
    taglineTa: "பதநீரில் காய்ச்சிய அசல் கருப்பட்டி",
    descEn:
      "Handcrafted by boiling pure palm neera in traditional vessels without sulphur or artificial colours. Rich in natural iron and minerals.",
    descTa:
      "பதநீரை பாரம்பரிய முறையில் காய்ச்சி தயாரிக்கப்பட்ட அசல் பனை கருப்பட்டி. எவ்வித சர்க்கரை அல்லது ரசாயன கலப்படமும் அற்றது.",
    packagingTypes: ["Block Pack"],
    specsEn: [
      { label: "Source", value: "Pure Palm Neera" },
      { label: "Sugar Added", value: "Zero Refined Sugar" },
    ],
    specsTa: [
      { label: "மூலப்பொருள்", value: "தூய பனை பதநீர்" },
      { label: "கலப்படம்", value: "வெள்ளை சர்க்கரை இல்லை" },
    ],
    wholesaleNotesEn: "Direct farm-gate supply for households and traditional sweet makers.",
    wholesaleNotesTa: "வீட்டு உபயோகம் மற்றும் பாரம்பரிய இனிப்புகளுக்கு நேரடி விநியோகம்.",
  },

  // 2. JAGGERY (VELLAM)
  {
    id: "cane-jaggery",
    nameEn: "Jaggery",
    nameTa: "வெல்லம்",
    category: "essential",
    brand: "VS Farm Direct",
    brandTa: "வி.எஸ் விவசாய நேரடி",
    image: "/images/products/traditional-jaggery.jpg",
    subEn: "Traditional Chemical-Free Vellam",
    subTa: "பாரம்பரிய நாட்டு வெல்லம்",
    badge: "PURE CANE",
    badgeTa: "இயற்கை",
    badgeType: "gold",
    rating: 4.9,
    reviewCount: 152,
    basePrice: 110,
    sizes: [
      { label: "1 kg", labelTa: "1 கிலோ", price: 110, originalPrice: 130, packaging: "Eco Pack", sizeKey: "1kg" },
      { label: "½ kg", labelTa: "அரை கிலோ (½ kg)", price: 55, originalPrice: 65, packaging: "Eco Pack", sizeKey: "0.5kg" },
    ],
    taglineEn: "Unbleached Sugarcane Jaggery",
    taglineTa: "ரசாயனம் அற்ற அச்சு & உருண்டை வெல்லம்",
    descEn:
      "Traditional sugarcane jaggery prepared without chemical bleaches or synthetic clarifiers. Rich natural caramel aroma for daily cooking and festive sweets.",
    descTa:
      "எவ்வித ரசாயன நிறமூட்டிகளும் இல்லாமல் சுத்தமான கரும்பு சாற்றில் தயாரிக்கப்பட்ட பாரம்பரிய வெல்லம்.",
    packagingTypes: ["Pack"],
    specsEn: [
      { label: "Bleaching", value: "Zero Chemical Bleach" },
      { label: "Best For", value: "Payasam, Pongal & Sweets" },
    ],
    specsTa: [
      { label: "சுத்திகரிப்பு", value: "ரசாயன வெளுப்பான் இல்லை" },
      { label: "பயன்பாடு", value: "பாயாசம், பொங்கல் & பலகாரம்" },
    ],
    wholesaleNotesEn: "Freshly sourced from farmer collectives.",
    wholesaleNotesTa: "விவசாயிகளிடமிருந்து நேரடியாக கொள்முதல் செய்யப்பட்டது.",
  },

  // 3. PALM JAGGERY POWDER
  {
    id: "palm-jaggery-powder",
    nameEn: "Palm Jaggery Powder",
    nameTa: "பனங்கருப்பட்டி தூள்",
    category: "essential",
    brand: "VS Organic Heritage",
    brandTa: "வி.எஸ் பாரம்பரியம்",
    image: "/images/products/palm-jaggery-powder.jpg",
    subEn: "Fine Granular Panangkarkandu / Karuppatti Powder",
    subTa: "சுத்தமான பனங்கருப்பட்டி தூள்",
    badge: "EASY USE",
    badgeTa: "சுலப பயன்பாடு",
    badgeType: "gold",
    rating: 4.9,
    reviewCount: 126,
    basePrice: 100,
    sizes: [
      { label: "1 kg", labelTa: "1 கிலோ", price: 100, originalPrice: 120, packaging: "Stand-Up Pouch", sizeKey: "1kg" },
      { label: "½ kg", labelTa: "அரை கிலோ (½ kg)", price: 50, originalPrice: 60, packaging: "Stand-Up Pouch", sizeKey: "0.5kg" },
    ],
    taglineEn: "Free-Flowing Palm Sweetener",
    taglineTa: "காபி, டீ மற்றும் பாயாசத்திற்கு ஏற்றது",
    descEn:
      "Finely powdered palm jaggery that dissolves effortlessly in warm beverages, porridges, and traditional recipes with natural mineral goodness.",
    descTa:
      "காபி, தேநீர், பால் மற்றும் குழந்தைகளுக்கான சத்து மாவில் எளிதாக கரையும் தூய பனங்கருப்பட்டி தூள்.",
    packagingTypes: ["Pouch"],
    specsEn: [
      { label: "Texture", value: "Fine Free-Flowing Powder" },
      { label: "Additives", value: "100% Pure, Zero Preservatives" },
    ],
    specsTa: [
      { label: "தன்மை", value: "எளிதில் கரையும் தூள்" },
      { label: "தரம்", value: "100% இயற்கை, கலப்படமற்றது" },
    ],
    wholesaleNotesEn: "Convenient daily-use pack for homes and cafes.",
    wholesaleNotesTa: "வீடுகள் மற்றும் உணவகங்களுக்கு ஏற்ற பேக்கிங்.",
  },

  // 4. COUNTRY SUGAR (NAATTU SAKKARAI)
  {
    id: "jaggery-powder",
    nameEn: "Country Sugar",
    nameTa: "நாட்டு சர்க்கரை",
    category: "essential",
    brand: "VS Farm Direct",
    brandTa: "வி.எஸ் விவசாய நேரடி",
    image: "/images/products/jaggery-powder.jpg",
    subEn: "Unrefined Cane Naattu Sakkarai",
    subTa: "சுத்தமான கரும்பு நாட்டு சர்க்கரை",
    badge: "DAILY ESSENTIAL",
    badgeTa: "அன்றாட தேவை",
    badgeType: "black",
    rating: 4.9,
    reviewCount: 194,
    basePrice: 110,
    sizes: [
      { label: "1 kg", labelTa: "1 கிலோ", price: 110, originalPrice: 130, packaging: "Stand-Up Pouch", sizeKey: "1kg" },
      { label: "½ kg", labelTa: "அரை கிலோ (½ kg)", price: 60, originalPrice: 70, packaging: "Stand-Up Pouch", sizeKey: "0.5kg" },
      { label: "¼ kg", labelTa: "கால் கிலோ (¼ kg)", price: 30, originalPrice: 35, packaging: "Pouch", sizeKey: "0.25kg" },
    ],
    taglineEn: "Healthy White-Sugar Alternative",
    taglineTa: "வெள்ளை சர்க்கரைக்கு ஆரோக்கிய மாற்று",
    descEn:
      "Sun-dried unrefined cane sugar retaining natural molasses, iron, and calcium. Ideal everyday sweetener for tea, coffee, and desserts.",
    descTa:
      "ரசாயன கலப்பில்லாமல் கரும்பு சாற்றில் இருந்து தயாரிக்கப்பட்ட இயற்கை நாட்டு சர்க்கரை. இரும்புச்சத்து மற்றும் கால்சியம் நிறைந்தது.",
    packagingTypes: ["Pouch"],
    specsEn: [
      { label: "Processing", value: "Unrefined & Sulphur-Free" },
      { label: "Best For", value: "Tea, Coffee, Baking & Sweets" },
    ],
    specsTa: [
      { label: "தயாரிப்பு", value: "சல்பர் மற்றும் ரசாயனம் அற்றது" },
      { label: "பயன்பாடு", value: "தேநீர், காபி & இனிப்புகள்" },
    ],
    wholesaleNotesEn: "Available in 1 kg, ½ kg, and ¼ kg packs.",
    wholesaleNotesTa: "1 கிலோ, அரை கிலோ மற்றும் கால் கிலோ அளவுகளில் கிடைக்கும்.",
  },

  // 5. GROUNDNUT OIL
  {
    id: "groundnut-oil",
    nameEn: "Groundnut Oil",
    nameTa: "கடலை எண்ணெய்",
    category: "oil",
    brand: "VS Organic Heritage",
    brandTa: "வி.எஸ் பாரம்பரியம்",
    image: "/images/products/groundnut-oil.jpg",
    subEn: "Wood-Pressed Marachekku Kadalai Ennai",
    subTa: "வாகை மரச்செக்கு கடலை எண்ணெய்",
    badge: "BESTSELLER",
    badgeTa: "அதிக விற்பனை",
    badgeType: "black",
    rating: 4.9,
    reviewCount: 248,
    basePrice: 250,
    sizes: [
      { label: "1 kg", labelTa: "1 கிலோ", price: 250, originalPrice: 285, packaging: "Bottle / Pouch", sizeKey: "1kg" },
      { label: "½ kg", labelTa: "அரை கிலோ (½ kg)", price: 125, originalPrice: 145, packaging: "Bottle", sizeKey: "0.5kg" },
    ],
    taglineEn: "Cold-Pressed Peanut Oil",
    taglineTa: "சுத்தமான நாட்டு நிலக்கடலை எண்ணெய்",
    descEn:
      "Hand-picked native peanut kernels cold-pressed in traditional Vaagai wooden chekkus. Unrefined and unbleached with rich nutty aroma.",
    descTa:
      "விவசாயிகளிடம் நேரடியாக கொள்முதல் செய்த நிலக்கடலையை பாரம்பரிய வாகை மரச்செக்கில் பிழிந்து வடிக்கப்பட்ட சுத்தமான கடலை எண்ணெய்.",
    packagingTypes: ["Bottle"],
    specsEn: [
      { label: "Extraction", value: "Cold Wood-Pressed (<45°C)" },
      { label: "Refining", value: "100% Unrefined" },
    ],
    specsTa: [
      { label: "உற்பத்தி முறை", value: "வாகை மரச்செக்கு" },
      { label: "சுத்திகரிப்பு", value: "100% ரசாயனம் அற்றது" },
    ],
    wholesaleNotesEn: "Fresh weekly batches pressed at our mills.",
    wholesaleNotesTa: "வாராந்திர புதிய அறுவடை எண்ணெய்.",
  },

  // 6. SESAME OIL (GINGELLY OIL)
  {
    id: "sesame-oil",
    nameEn: "Sesame Oil (Gingelly Oil)",
    nameTa: "நல்லெண்ணெய்",
    category: "oil",
    brand: "VS Organic Heritage",
    brandTa: "வி.எஸ் பாரம்பரியம்",
    image: "/images/products/sesame-oil.jpg",
    subEn: "Traditional Chekku Nalla Ennai",
    subTa: "பனைவெல்லம் சேர்த்த மரச்செக்கு நல்லெண்ணெய்",
    badge: "TOP RATED",
    badgeTa: "சிறந்த தரம்",
    badgeType: "black",
    rating: 5.0,
    reviewCount: 215,
    basePrice: 330,
    sizes: [
      { label: "1 kg", labelTa: "1 கிலோ", price: 330, originalPrice: 375, packaging: "Bottle", sizeKey: "1kg" },
      { label: "½ kg", labelTa: "அரை கிலோ (½ kg)", price: 170, originalPrice: 195, packaging: "Bottle", sizeKey: "0.5kg" },
    ],
    taglineEn: "Cold-Pressed Black Sesame Oil",
    taglineTa: "நாட்டு கருப்பு எள் & பனைவெல்லம்",
    descEn:
      "Slow-pressed native black sesame seeds blended with pure palm jaggery in wooden chekkus for authentic South Indian aroma and nutrition.",
    descTa:
      "நாட்டு கருப்பு எள்ளுடன் சுத்தமான பனைவெல்லம் சேர்த்து பாரம்பரிய மரச்செக்கில் பிழியப்பட்ட சுத்தமான நல்லெண்ணெய்.",
    packagingTypes: ["Bottle"],
    specsEn: [
      { label: "Seed Variety", value: "Native Black Sesame" },
      { label: "Best For", value: "Idli Podi, Pickles, Oil Bath" },
    ],
    specsTa: [
      { label: "எள் வகை", value: "நாட்டு கருப்பு எள்" },
      { label: "பயன்பாடு", value: "சமையல், ஊறுகாய் & எண்ணெய் குளியல்" },
    ],
    wholesaleNotesEn: "Pure unrefined gingelly oil without mineral oil blends.",
    wholesaleNotesTa: "கலப்படமற்ற தூய செக்கு நல்லெண்ணெய்.",
  },

  // 7. COCONUT OIL
  {
    id: "coconut-oil",
    nameEn: "Coconut Oil",
    nameTa: "தேங்காய் எண்ணெய்",
    category: "oil",
    brand: "VS Farm Direct",
    brandTa: "வி.எஸ் விவசாய நேரடி",
    image: "/images/products/coconut-oil.jpg",
    subEn: "Sulphur-Free Sun-Dried Copra Oil",
    subTa: "கந்தகம் இல்லாத கொப்பரை தேங்காய் எண்ணெய்",
    badge: "EDIBLE GRADE",
    badgeTa: "சமையல் தரம்",
    badgeType: "black",
    rating: 4.9,
    reviewCount: 190,
    basePrice: 380,
    sizes: [
      { label: "1 kg", labelTa: "1 கிலோ", price: 380, originalPrice: 430, packaging: "Bottle", sizeKey: "1kg" },
      { label: "½ kg", labelTa: "அரை கிலோ (½ kg)", price: 190, originalPrice: 215, packaging: "Bottle", sizeKey: "0.5kg" },
    ],
    taglineEn: "Pure Cold-Pressed Copra Oil",
    taglineTa: "இயற்கையாக உலர்த்திய கொப்பரை",
    descEn:
      "100% sulphur-free sun-dried copra cold-pressed without chemical bleaches. Naturally rich in lauric acid for both cooking and hair care.",
    descTa:
      "வெயிலில் இயற்கையாக உலர்த்திய கந்தகமில்லா கொப்பரையிலிருந்து மரச்செக்கில் பிழியப்பட்ட தேங்காய் எண்ணெய். சமையல் மற்றும் கூந்தலுக்கு சிறந்தது.",
    packagingTypes: ["Bottle"],
    specsEn: [
      { label: "Copra Quality", value: "100% Sulphur-Free" },
      { label: "Usage", value: "Cooking, Baby Massage & Hair" },
    ],
    specsTa: [
      { label: "கொப்பரை", value: "கந்தகம் அற்ற இயற்கை கொப்பரை" },
      { label: "பயன்பாடு", value: "சமையல், கூந்தல் & மசாஜ்" },
    ],
    wholesaleNotesEn: "Pure aroma with zero synthetic fragrance.",
    wholesaleNotesTa: "செயற்கை வாசனை திரவியம் இல்லாதது.",
  },

  // 8. LAMP OIL (VILAKKU ENNAI)
  {
    id: "lamp-oil",
    nameEn: "Lamp Oil",
    nameTa: "விளக்கு எண்ணெய்",
    category: "oil",
    brand: "VS Organic Heritage",
    brandTa: "வி.எஸ் பாரம்பரியம்",
    image: "/images/products/deepam-oil.jpg",
    subEn: "Traditional Vilakku Ennai for Bright Flame",
    subTa: "பூஜை மற்றும் தீபம் ஏற்றும் எண்ணெய்",
    badge: "POOJA SPECIAL",
    badgeTa: "பூஜை சிறப்பு",
    badgeType: "gold",
    rating: 4.9,
    reviewCount: 138,
    basePrice: 300,
    sizes: [
      { label: "1 kg", labelTa: "1 கிலோ", price: 300, originalPrice: 340, packaging: "Bottle", sizeKey: "1kg" },
      { label: "½ kg", labelTa: "அரை கிலோ (½ kg)", price: 150, originalPrice: 170, packaging: "Bottle", sizeKey: "0.5kg" },
      { label: "¼ kg", labelTa: "கால் கிலோ (¼ kg)", price: 80, originalPrice: 95, packaging: "Bottle", sizeKey: "0.25kg" },
    ],
    taglineEn: "Pure Traditional Pooja Lamp Oil",
    taglineTa: "தெளிவான சுடர் தரும் விளக்கு எண்ணெய்",
    descEn:
      "Traditional pure lamp oil crafted for daily home poojas and temple diyas. Burns steadily with a bright, low-soot sacred flame.",
    descTa:
      "தினசரி பூஜை மற்றும் கோவில் தீபங்களுக்கு ஏற்ற வகையில் தயாரிக்கப்பட்ட தூய விளக்கு எண்ணெய். புகையற்ற பிரகாசமான சுடர் தரும்.",
    packagingTypes: ["Bottle"],
    specsEn: [
      { label: "Flame", value: "Steady & Low-Soot" },
      { label: "Best For", value: "Home Pooja & Temple Lamps" },
    ],
    specsTa: [
      { label: "சுடர்", value: "புகையற்ற பிரகாசமான சுடர்" },
      { label: "பயன்பாடு", value: "வீட்டு பூஜை & கோவில் தீபம்" },
    ],
    wholesaleNotesEn: "Available in 1 kg, ½ kg, and ¼ kg bottles.",
    wholesaleNotesTa: "1 கிலோ, அரை கிலோ மற்றும் கால் கிலோ பாட்டில்களில்.",
  },

  // 9. MUSTARD OIL
  {
    id: "mustard-oil",
    nameEn: "Mustard Oil",
    nameTa: "கடுகு எண்ணெய்",
    category: "oil",
    brand: "VS Organic Heritage",
    brandTa: "வி.எஸ் பாரம்பரியம்",
    image: "/images/products/mustard-oil.jpg",
    subEn: "Cold-Pressed Kadugu Ennai (Kachi Ghani)",
    subTa: "மரச்செக்கு கார கடுகு எண்ணெய்",
    badge: "COLD PRESSED",
    badgeTa: "மரச்செக்கு",
    badgeType: "gold",
    rating: 4.8,
    reviewCount: 98,
    basePrice: 250,
    sizes: [
      { label: "1 kg", labelTa: "1 கிலோ", price: 250, originalPrice: 285, packaging: "Bottle", sizeKey: "1kg" },
      { label: "½ kg", labelTa: "அரை கிலோ (½ kg)", price: 125, originalPrice: 145, packaging: "Bottle", sizeKey: "0.5kg" },
      { label: "¼ kg", labelTa: "கால் கிலோ (¼ kg)", price: 65, originalPrice: 75, packaging: "Bottle", sizeKey: "0.25kg" },
    ],
    taglineEn: "Authentic Wood-Pressed Kadugu Oil",
    taglineTa: "ஊறுகாய் மற்றும் சமையலுக்கு ஏற்றது",
    descEn:
      "Extracted from high-grade black mustard seeds at low temperatures. Natural sharp pungency, high smoke point, ideal for pickles and curries.",
    descTa:
      "உயர்தர கருங்கடுகு விதைகளை மரச்செக்கில் பிழிந்து எடுக்கப்பட்ட சுத்தமான கடுகு எண்ணெய். ஊறுகாய் மற்றும் தாளிப்புக்கு சிறந்தது.",
    packagingTypes: ["Bottle"],
    specsEn: [
      { label: "Type", value: "Kachi Ghani Black Mustard" },
      { label: "Best For", value: "Pickles, Tadka & Body Massage" },
    ],
    specsTa: [
      { label: "வகை", value: "தூய கருங்கடுகு எண்ணெய்" },
      { label: "பயன்பாடு", value: "ஊறுகாய், சமையல் & மசாஜ்" },
    ],
    wholesaleNotesEn: "Pure single-seed cold-pressed extraction.",
    wholesaleNotesTa: "கலப்படமற்ற தூய கடுகு எண்ணெய்.",
  },

  // 10. NEEM OIL
  {
    id: "neem-oil",
    nameEn: "Neem Oil",
    nameTa: "வேப்ப எண்ணெய்",
    category: "oil",
    brand: "VS Farm Direct",
    brandTa: "வி.எஸ் விவசாய நேரடி",
    image: "/images/products/neem-oil.jpg",
    subEn: "Cold-Pressed Veppennai",
    subTa: "சுத்தமான மரச்செக்கு வேப்பெண்ணெய்",
    badge: "100% PURE",
    badgeTa: "100% தூயது",
    badgeType: "gold",
    rating: 4.8,
    reviewCount: 110,
    basePrice: 300,
    sizes: [
      { label: "1 kg", labelTa: "1 கிலோ", price: 300, originalPrice: 345, packaging: "Bottle", sizeKey: "1kg" },
      { label: "½ kg", labelTa: "அரை கிலோ (½ kg)", price: 150, originalPrice: 175, packaging: "Bottle", sizeKey: "0.5kg" },
      { label: "¼ kg", labelTa: "கால் கிலோ (¼ kg)", price: 80, originalPrice: 95, packaging: "Bottle", sizeKey: "0.25kg" },
    ],
    taglineEn: "Natural Agricultural & Herbal Oil",
    taglineTa: "இயற்கை விவசாயம் & தோல் பாதுகாப்பு",
    descEn:
      "Cold-pressed from sun-dried native neem kernels without solvents. Ideal for organic garden pest protection, herbal care, and lamps.",
    descTa:
      "நாட்டு வேப்பங்கொட்டைகளை மரச்செக்கில் பிழிந்து தயாரிக்கப்பட்ட தூய வேப்பெண்ணெய். இயற்கை விவசாயம் மற்றும் மூலிகை பயன்பாட்டிற்கு உகந்தது.",
    packagingTypes: ["Bottle"],
    specsEn: [
      { label: "Extraction", value: "Cold-Pressed Neem Seed" },
      { label: "Best For", value: "Organic Gardening & Herbal Care" },
    ],
    specsTa: [
      { label: "உற்பத்தி", value: "மரச்செக்கு வேப்பங்கொட்டை" },
      { label: "பயன்பாடு", value: "மாடித் தோட்டம் & இயற்கை விவசாயம்" },
    ],
    wholesaleNotesEn: "Zero synthetic emulsifiers or solvents.",
    wholesaleNotesTa: "ரசாயன கரைப்பான்கள் இல்லாதது.",
  },

  // 11. MAHUA OIL (ILUPPAI OIL)
  {
    id: "mahua-oil",
    nameEn: "Mahua Oil (Iluppai Oil)",
    nameTa: "இலுப்பை எண்ணெய்",
    category: "oil",
    brand: "VS Organic Heritage",
    brandTa: "வி.எஸ் பாரம்பரியம்",
    image: "/images/products/mahua-oil.jpg",
    subEn: "Cold-Pressed Iluppai Ennai",
    subTa: "பாரம்பரிய மரச்செக்கு இலுப்பை எண்ணெய்",
    badge: "HERITAGE",
    badgeTa: "பாரம்பரியம்",
    badgeType: "gold",
    rating: 4.9,
    reviewCount: 87,
    basePrice: 260,
    sizes: [
      { label: "1 kg", labelTa: "1 கிலோ", price: 260, originalPrice: 295, packaging: "Bottle", sizeKey: "1kg" },
      { label: "½ kg", labelTa: "அரை கிலோ (½ kg)", price: 130, originalPrice: 150, packaging: "Bottle", sizeKey: "0.5kg" },
      { label: "¼ kg", labelTa: "கால் கிலோ (¼ kg)", price: 70, originalPrice: 80, packaging: "Bottle", sizeKey: "0.25kg" },
    ],
    taglineEn: "Traditional Wood-Pressed Iluppai Oil",
    taglineTa: "தீபம் மற்றும் பாரம்பரிய பயன்பாட்டிற்கு",
    descEn:
      "Pressed from wild mahua (iluppai) seeds in traditional wooden chekkus. Widely valued for sacred lamps, Siddha remedies, and joint care.",
    descTa:
      "காட்டு இலுப்பை விதைகளை பாரம்பரிய மரச்செக்கில் பிழிந்து எடுக்கப்பட்ட சுத்தமான இலுப்பை எண்ணெய். தீபம் மற்றும் சித்த மருத்துவ பயன்பாட்டிற்கு சிறந்தது.",
    packagingTypes: ["Bottle"],
    specsEn: [
      { label: "Source", value: "Wild Mahua Seeds" },
      { label: "Best For", value: "Temple Lamps & Joint Relief" },
    ],
    specsTa: [
      { label: "மூலப்பொருள்", value: "நாட்டு இலுப்பை விதைகள்" },
      { label: "பயன்பாடு", value: "தீபம் மற்றும் வெளிப்புற மசாஜ்" },
    ],
    wholesaleNotesEn: "Pure unrefined iluppai oil in 1 kg, ½ kg, and ¼ kg.",
    wholesaleNotesTa: "1 கிலோ, அரை கிலோ மற்றும் கால் கிலோ அளவுகளில்.",
  },

  // 12. TOOR DAL (PIGEON PEAS)
  {
    id: "thovuram-parupu",
    nameEn: "Toor Dal (Pigeon Peas)",
    nameTa: "துவரம் பருப்பு",
    category: "pulse",
    brand: "VS Farm Direct",
    brandTa: "வி.எஸ் விவசாய நேரடி",
    image: "/images/products/thuvaram-paruppu.jpg",
    subEn: "Unpolished Farm Thuvaram Paruppu",
    subTa: "பாலீஷ் செய்யாத நாட்டு துவரம் பருப்பு",
    badge: "UNPOLISHED",
    badgeTa: "பாலீஷ் இல்லை",
    badgeType: "black",
    rating: 4.9,
    reviewCount: 164,
    basePrice: 170,
    sizes: [
      { label: "1 kg", labelTa: "1 கிலோ", price: 170, originalPrice: 195, packaging: "Eco Pack", sizeKey: "1kg" },
      { label: "½ kg", labelTa: "அரை கிலோ (½ kg)", price: 85, originalPrice: 100, packaging: "Eco Pack", sizeKey: "0.5kg" },
      { label: "¼ kg", labelTa: "கால் கிலோ (¼ kg)", price: 45, originalPrice: 55, packaging: "Eco Pack", sizeKey: "0.25kg" },
    ],
    taglineEn: "Native Unpolished Toor Dal",
    taglineTa: "சாம்பார் மற்றும் ரசத்திற்கு ஏற்றது",
    descEn:
      "Zero oil or talc-polished native pigeon peas that cook fast to a creamy texture and deliver rich authentic South Indian sambar flavour.",
    descTa:
      "எவ்வித ஆயில் அல்லது மாவு பாலீஷ் இல்லாத இயற்கையான நாட்டு துவரம் பருப்பு. விரைவில் வேகும், சுவையான சாம்பாருக்கு உகந்தது.",
    packagingTypes: ["Eco Pack"],
    specsEn: [
      { label: "Polishing", value: "Zero Oil / Talc Polish" },
      { label: "Best For", value: "Sambar, Rasam & Paruppu" },
    ],
    specsTa: [
      { label: "சுத்திகரிப்பு", value: "பாலீஷ் செய்யப்படாத இயற்கை பருப்பு" },
      { label: "பயன்பாடு", value: "சாம்பார், ரசம் & கூட்டு" },
    ],
    wholesaleNotesEn: "Fresh harvest direct from dryland farms.",
    wholesaleNotesTa: "மானாவாரி விவசாயிகளிடமிருந்து நேரடி கொள்முதல்.",
  },

  // 13. CHANA DAL (BENGAL GRAM)
  {
    id: "kadala-parupu",
    nameEn: "Chana Dal (Bengal Gram)",
    nameTa: "கடலைப் பருப்பு",
    category: "pulse",
    brand: "VS Farm Direct",
    brandTa: "வி.எஸ் விவசாய நேரடி",
    image: "/images/products/kadala-paruppu.jpg",
    subEn: "Unpolished Kadalai Paruppu",
    subTa: "பாலீஷ் செய்யாத நாட்டு கடலைப் பருப்பு",
    badge: "FARM FRESH",
    badgeTa: "புதிய அறுவடை",
    badgeType: "gold",
    rating: 4.8,
    reviewCount: 118,
    basePrice: 140,
    sizes: [
      { label: "1 kg", labelTa: "1 கிலோ", price: 140, originalPrice: 160, packaging: "Eco Pack", sizeKey: "1kg" },
      { label: "½ kg", labelTa: "அரை கிலோ (½ kg)", price: 70, originalPrice: 80, packaging: "Eco Pack", sizeKey: "0.5kg" },
      { label: "¼ kg", labelTa: "கால் கிலோ (¼ kg)", price: 35, originalPrice: 42, packaging: "Eco Pack", sizeKey: "0.25kg" },
    ],
    taglineEn: "High-Protein Native Bengal Gram",
    taglineTa: "வடை, பாயாசம் & தாளிப்புக்கு",
    descEn:
      "Naturally milled, unpolished native Bengal gram split pulses packed with plant protein and dietary fibre. Ideal for vada, kootu, and sundal.",
    descTa:
      "இயற்கை முறையில் உடைக்கப்பட்ட பாலீஷ் செய்யாத நாட்டு கடலைப் பருப்பு. பருப்பு வடை, கூட்டு மற்றும் தாளிப்புக்கு சிறந்தது.",
    packagingTypes: ["Eco Pack"],
    specsEn: [
      { label: "Polishing", value: "100% Unpolished" },
      { label: "Best For", value: "Masala Vada, Kootu & Tadka" },
    ],
    specsTa: [
      { label: "சுத்திகரிப்பு", value: "100% பாலீஷ் இல்லாதது" },
      { label: "பயன்பாடு", value: "மசால் வடை, கூட்டு & தாளிப்பு" },
    ],
    wholesaleNotesEn: "Clean sorted grains with zero artificial colour.",
    wholesaleNotesTa: "நிறமூட்டி இல்லாத சுத்தமான பருப்பு.",
  },

  // 14. MOONG DAL (GREEN GRAM)
  {
    id: "pasi-parupu",
    nameEn: "Moong Dal (Green Gram)",
    nameTa: "பாசிப் பருப்பு",
    category: "pulse",
    brand: "VS Farm Direct",
    brandTa: "வி.எஸ் விவசாய நேரடி",
    image: "/images/products/paasi-paruppu.jpg",
    subEn: "Unpolished Paasi Paruppu",
    subTa: "சுத்தமான நாட்டு பாசிப் பருப்பு",
    badge: "LIGHT & PURE",
    badgeTa: "எளிதில் செரிமானம்",
    badgeType: "gold",
    rating: 4.9,
    reviewCount: 132,
    basePrice: 160,
    sizes: [
      { label: "1 kg", labelTa: "1 கிலோ", price: 160, originalPrice: 185, packaging: "Eco Pack", sizeKey: "1kg" },
      { label: "½ kg", labelTa: "அரை கிலோ (½ kg)", price: 80, originalPrice: 95, packaging: "Eco Pack", sizeKey: "0.5kg" },
      { label: "¼ kg", labelTa: "கால் கிலோ (¼ kg)", price: 40, originalPrice: 48, packaging: "Eco Pack", sizeKey: "0.25kg" },
    ],
    taglineEn: "Wholesome Protein-Rich Green Gram",
    taglineTa: "பொங்கல், பாயாசம் மற்றும் கூட்டுக்கு",
    descEn:
      "Light, easy-to-digest unpolished split green gram packed with natural protein and folate. Perfect for Ven Pongal, payasam, and kootu.",
    descTa:
      "எளிதில் செரிமானமாகும் புரதச்சத்து நிறைந்த நாட்டு பாசிப் பருப்பு. வெண் பொங்கல், பருப்பு பாயாசம் மற்றும் கூட்டுக்கு ஏற்றது.",
    packagingTypes: ["Eco Pack"],
    specsEn: [
      { label: "Polishing", value: "Unpolished Natural Split" },
      { label: "Best For", value: "Ven Pongal, Payasam & Khichdi" },
    ],
    specsTa: [
      { label: "தரம்", value: "பாலீஷ் செய்யாத இயற்கை பருப்பு" },
      { label: "பயன்பாடு", value: "வெண் பொங்கல், பாயாசம்" },
    ],
    wholesaleNotesEn: "Freshly packed in 1 kg, ½ kg, and ¼ kg.",
    wholesaleNotesTa: "1 கிலோ, அரை கிலோ மற்றும் கால் கிலோ அளவுகளில்.",
  },

  // 15. URAD DAL (BLACK GRAM)
  {
    id: "olutham-parupu",
    nameEn: "Urad Dal (Black Gram)",
    nameTa: "உளுந்தம் பருப்பு",
    category: "pulse",
    brand: "VS Farm Direct",
    brandTa: "வி.எஸ் விவசாய நேரடி",
    image: "/images/products/ulutham-paruppu.jpg",
    subEn: "Unpolished Uluntham Paruppu",
    subTa: "பாரம்பரிய உளுந்தம் பருப்பு",
    badge: "IDLI & VADA",
    badgeTa: "இட்லி & வடை",
    badgeType: "black",
    rating: 4.9,
    reviewCount: 158,
    basePrice: 170,
    sizes: [
      { label: "1 kg", labelTa: "1 கிலோ", price: 170, originalPrice: 195, packaging: "Eco Pack", sizeKey: "1kg" },
      { label: "½ kg", labelTa: "அரை கிலோ (½ kg)", price: 85, originalPrice: 100, packaging: "Eco Pack", sizeKey: "0.5kg" },
      { label: "¼ kg", labelTa: "கால் கிலோ (¼ kg)", price: 45, originalPrice: 52, packaging: "Eco Pack", sizeKey: "0.25kg" },
    ],
    taglineEn: "High-Yield Fluffy Batter Dal",
    taglineTa: "மென்மையான இட்லி & மொறுமொறு வடை",
    descEn:
      "Unpolished high-yield black gram pulses that grind into extra-fluffy batter for soft idlis, crispy medu vadas, and dosas.",
    descTa:
      "மாவு அதிக அளவு காணும் பாலீஷ் இல்லாத அசல் உளுந்தம் பருப்பு. மிருதுவான இட்லி, தோசை மற்றும் மொறுமொறு உளுந்து வடைக்கு சிறந்தது.",
    packagingTypes: ["Eco Pack"],
    specsEn: [
      { label: "Grinding Yield", value: "High Batter Volume" },
      { label: "Best For", value: "Soft Idli, Dosa & Medu Vada" },
    ],
    specsTa: [
      { label: "மாவு காணும் திறன்", value: "அதிக உபரி & மென்மை" },
      { label: "பயன்பாடு", value: "இட்லி, தோசை & உளுந்து வடை" },
    ],
    wholesaleNotesEn: "Ideal for homes, tiffin centres, and restaurants.",
    wholesaleNotesTa: "வீடுகள் மற்றும் உணவகங்களுக்கு ஏற்ற தரம்.",
  },
];

interface ProductCatalogProps {
  onSelectProductForEnquiry?: (productName: string) => void;
}

export default function ProductCatalog({}: ProductCatalogProps = {}) {
  const { language } = useLanguage();
  const { items: cartItems, addToCart, updateQuantity, openCart } = useCart();
  const isTa = language === "ta";

  // Category & Sub-item Filter States
  const [selectedCategory, setSelectedCategory] = useState<"all" | "oil" | "essential" | "pulse">("all");
  const [selectedSubFilter, setSelectedSubFilter] = useState<string>("all");

  const handleCategoryChange = (cat: "all" | "oil" | "essential" | "pulse") => {
    setSelectedCategory(cat);
    setSelectedSubFilter("all");
  };

  // Sub-filter options (Filter by Oil, Jaggery, Dal, etc.)
  const subFilterOptions = useMemo(() => {
    const pool =
      selectedCategory === "all"
        ? PRODUCTS_DATA.filter((p) => p.category === "oil")
        : PRODUCTS_DATA.filter((p) => p.category === selectedCategory);

    return pool.map((p) => ({
      id: p.id,
      labelEn: p.nameEn.replace(/\s*\([^)]*\)/g, ""),
      labelTa: p.nameTa,
    }));
  }, [selectedCategory]);

  // Active packaging size selection index per product (default to 1kg, index 0)
  const [selectedSizes, setSelectedSizes] = useState<Record<string, number>>({});

  // Filtering Logic
  const filteredProducts = useMemo(() => {
    return PRODUCTS_DATA.filter((product) => {
      if (selectedCategory !== "all" && product.category !== selectedCategory) {
        return false;
      }
      if (selectedSubFilter !== "all" && product.id !== selectedSubFilter) {
        return false;
      }
      return true;
    });
  }, [selectedCategory, selectedSubFilter]);

  const getProductActiveIdx = (product: ProductItem): number => {
    if (selectedSizes[product.id] !== undefined) {
      return selectedSizes[product.id];
    }
    const oneKgIdx = product.sizes.findIndex((s) => s.sizeKey === "1kg");
    return oneKgIdx !== -1 ? oneKgIdx : 0;
  };

  const handleSelectSize = (productId: string, sizeIdx: number) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: sizeIdx }));
  };

  return (
    <section
      id="products"
      style={{
        paddingTop: "76px",
        paddingBottom: "84px",
        backgroundColor: "#FFFFFF",
      }}
    >
      <div className="site-container">
        {/* Section Header */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            marginBottom: "24px",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <div>
            <span
              className="eyebrow-text"
              style={{ display: "block", marginBottom: "6px" }}
            >
              {isTa ? "வகை வாரியாக வாங்கவும் • ஆர்கானிக் தயாரிப்புகள்" : "SHOP BY CATEGORY • TRADITIONAL ESSENTIALS"}
            </span>

            <h2
              className="font-serif"
              style={{
                fontSize: "clamp(26px, 3.8vw, 36px)",
                fontWeight: 700,
                color: "#141612",
                letterSpacing: "0.01em",
                margin: 0,
              }}
            >
              {isTa ? "வகை வாரியாக வாங்கவும்" : "SHOP BY CATEGORY"}
            </h2>
          </div>

          <div
            style={{
              fontSize: "13px",
              fontWeight: 600,
              color: "#6B675E",
            }}
          >
            {isTa
              ? `${filteredProducts.length} தயாரிப்புகள் காட்டப்படுகின்றன`
              : `Showing ${filteredProducts.length} of ${PRODUCTS_DATA.length} products`}
          </div>
        </div>

        {/* Shop by Category Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            gap: "14px",
            marginBottom: "24px",
          }}
        >
          {[
            {
              key: "all" as const,
              titleEn: "All Products",
              titleTa: "அனைத்து தயாரிப்புகள்",
              count: "15 Items",
              countTa: "15 பொருட்கள்",
              subEn: "Complete Organic Range",
              subTa: "முழு ஆர்கானிக் தொகுப்பு",
              image: null,
              accent: "#141612",
              bg: "#FAF8F5",
            },
            {
              key: "oil" as const,
              titleEn: "Chekku Oils",
              titleTa: "மரச்செக்கு எண்ணெய்கள்",
              count: "7 Oils",
              countTa: "7 எண்ணெய்கள்",
              subEn: "Groundnut, Sesame, Coconut & more",
              subTa: "கடலை, நல்லெண்ணெய், தேங்காய்",
              image: "/images/products/groundnut-oil.jpg",
              accent: "#2E6F40",
              bg: "#F3F8F4",
            },
            {
              key: "essential" as const,
              titleEn: "Jaggery & Sugar",
              titleTa: "வெல்லம் & சர்க்கரை",
              count: "4 Items",
              countTa: "4 பொருட்கள்",
              subEn: "Karuppatti, Vellam, Country Sugar",
              subTa: "கருப்பட்டி, வெல்லம், நாட்டு சர்க்கரை",
              image: "/images/products/palm-jaggery-powder.jpg",
              accent: "#9E6F1B",
              bg: "#FBF7EE",
            },
            {
              key: "pulse" as const,
              titleEn: "Pulses & Dals",
              titleTa: "பருப்பு வகைகள்",
              count: "4 Dals",
              countTa: "4 பருப்புகள்",
              subEn: "Toor, Chana, Moong & Urad Dal",
              subTa: "துவரம், கடலை, பாசி, உளுந்து",
              image: "/images/products/thuvaram-paruppu.jpg",
              accent: "#8C3B2B",
              bg: "#FCF4F2",
            },
          ].map((cat) => {
            const isActive = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => handleCategoryChange(cat.key)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  padding: "12px 14px",
                  borderRadius: "14px",
                  border: isActive ? `2px solid ${cat.accent}` : "1px solid #E8E3D9",
                  backgroundColor: isActive ? cat.bg : "#FFFFFF",
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "all 0.18s ease",
                  boxShadow: isActive ? "0 6px 18px rgba(20,22,18,0.08)" : "0 2px 6px rgba(20,22,18,0.03)",
                }}
              >
                <div
                  style={{
                    width: "54px",
                    height: "54px",
                    borderRadius: "10px",
                    overflow: "hidden",
                    flexShrink: 0,
                    backgroundColor: isActive ? "#FFFFFF" : cat.bg,
                    border: "1px solid #ECE7DD",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {cat.image ? (
                    <img
                      src={cat.image}
                      alt={isTa ? cat.titleTa : cat.titleEn}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  ) : (
                    <LayoutGrid size={24} strokeWidth={1.8} color={cat.accent} />
                  )}
                </div>

                <div style={{ minWidth: 0, flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "6px",
                      marginBottom: "2px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "14px",
                        fontWeight: 700,
                        color: "#141612",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {isTa ? cat.titleTa : cat.titleEn}
                    </span>
                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: 700,
                        color: isActive ? "#FFFFFF" : cat.accent,
                        backgroundColor: isActive ? cat.accent : cat.bg,
                        padding: "2px 8px",
                        borderRadius: "999px",
                        flexShrink: 0,
                      }}
                    >
                      {isTa ? cat.countTa : cat.count}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#6B675E",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {isTa ? cat.subTa : cat.subEn}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Filter by Oil / Product Type Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "28px",
            padding: "12px 16px",
            backgroundColor: "#FAF8F5",
            borderRadius: "12px",
            border: "1px solid #ECE7DD",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "12px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.04em",
              color: "#5C584F",
              flexShrink: 0,
              marginRight: "4px",
            }}
          >
            <SlidersHorizontal size={14} strokeWidth={2} color="#9E6F1B" />
            <span>
              {isTa
                ? selectedCategory === "essential"
                  ? "வெல்லம் & சர்க்கரை:"
                  : selectedCategory === "pulse"
                  ? "பருப்பு வகை:"
                  : "எண்ணெய் வகை:"
                : selectedCategory === "essential"
                ? "Filter by Sweetener:"
                : selectedCategory === "pulse"
                ? "Filter by Dal:"
                : "Filter by Oil:"}
            </span>
          </div>

          <div
            className="mobile-scroll-row"
            style={{
              display: "flex",
              gap: "8px",
              overflowX: "auto",
              paddingBottom: "2px",
              flex: 1,
              minWidth: 0,
            }}
          >
            <button
              type="button"
              onClick={() => setSelectedSubFilter("all")}
              className={`btn-cta ${selectedSubFilter === "all" ? "btn-cta-primary" : "btn-cta-secondary"} btn-cta-sm`}
              style={{ flexShrink: 0 }}
            >
              {isTa ? "அனைத்தும்" : "All"}
            </button>

            {subFilterOptions.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (selectedCategory === "all") {
                    setSelectedCategory("oil");
                  }
                  setSelectedSubFilter(item.id);
                }}
                className={`btn-cta ${selectedSubFilter === item.id ? "btn-cta-primary" : "btn-cta-secondary"} btn-cta-sm`}
                style={{ flexShrink: 0 }}
              >
                {isTa ? item.labelTa : item.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "60px 20px",
              backgroundColor: "#FAF8F5",
              borderRadius: "16px",
              border: "1px solid #ECE7DD",
            }}
          >
            <Package size={42} strokeWidth={1.5} color="#9E6F1B" style={{ margin: "0 auto 12px auto" }} />
            <h3 style={{ fontSize: "18px", fontWeight: 700, color: "#141612", marginBottom: "8px" }}>
              {isTa ? "தயாரிப்புகள் கிடைக்கவில்லை" : "No Products Found"}
            </h3>
            <button
              onClick={() => handleCategoryChange("all")}
              className="btn-cta btn-cta-primary btn-cta-sm"
            >
              {isTa ? "அனைத்து பொருட்களையும் காண்க" : "View All Products"}
            </button>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
              gap: "24px",
            }}
            className="bestsellers-product-grid"
          >
            {filteredProducts.map((product) => {
              const activeSizeIdx = getProductActiveIdx(product);
              const currentSize = product.sizes[activeSizeIdx] || product.sizes[0];
              const discountPct = Math.round(
                ((currentSize.originalPrice - currentSize.price) / currentSize.originalPrice) * 100
              );

              const packagingTag =
                product.category === "oil"
                  ? isTa
                    ? "மரச்செக்கு எண்ணெய்"
                    : "Cold Wood-Pressed"
                  : product.category === "essential"
                  ? isTa
                    ? "இயற்கை இனிப்பு"
                    : "Unrefined Sweetener"
                  : isTa
                  ? "பாலீஷ் இல்லாத பருப்பு"
                  : "Unpolished Dal";

              return (
                <div
                  key={product.id}
                  id={product.id}
                  className="lux-product-card"
                  style={{
                    backgroundColor: "#FFFFFF",
                    borderRadius: "12px",
                    border: "1px solid #ECE7DD",
                    padding: "20px",
                    display: "flex",
                    flexDirection: "column",
                    position: "relative",
                    transition: "all 0.28s ease",
                  }}
                >
                  {/* Top Badge & Tag */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "14px",
                      minHeight: "24px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "10px",
                        fontWeight: 700,
                        letterSpacing: "0.08em",
                        padding: "3px 8px",
                        borderRadius: "4px",
                        backgroundColor:
                          product.badgeType === "black"
                            ? "#141612"
                            : product.badgeType === "gold"
                            ? "#FAF4E8"
                            : "#E6F8EB",
                        color:
                          product.badgeType === "black"
                            ? "#FFFFFF"
                            : product.badgeType === "gold"
                            ? "#9E6F1B"
                            : "#166534",
                        border:
                          product.badgeType === "gold" ? "1px solid #E5D4B3" : "none",
                      }}
                    >
                      {isTa ? product.badgeTa : product.badge}
                    </span>

                    <span
                      style={{
                        fontSize: "10.5px",
                        fontWeight: 600,
                        color: "#84877E",
                      }}
                    >
                      {packagingTag}
                    </span>
                  </div>

                  {/* Product Visual Stage */}
                  <div
                    style={{
                      width: "100%",
                      height: "230px",
                      backgroundColor: "#FAF8F5",
                      borderRadius: "10px",
                      marginBottom: "16px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src={product.image}
                      alt={isTa ? product.nameTa : product.nameEn}
                      loading="lazy"
                      decoding="async"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transition: "transform 0.4s ease",
                      }}
                      className="product-card-img"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                        const parent = e.currentTarget.parentElement;
                        if (parent) {
                          const fallback = parent.querySelector(".svg-fallback");
                          if (fallback) (fallback as HTMLElement).style.display = "block";
                        }
                      }}
                    />

                    {/* SVG Fallback */}
                    <div
                      className="svg-fallback"
                      style={{
                        display: "none",
                        width: "100%",
                        height: "100%",
                        padding: "20px",
                      }}
                    >
                      <svg width="100%" height="100%" viewBox="0 0 140 180" fill="none">
                        <ellipse cx="70" cy="168" rx="46" ry="7" fill="#201C17" fillOpacity="0.08" />
                        <rect x="58" y="10" width="24" height="16" rx="3" fill="#181915" />
                        <path
                          d="M62 46 C52 58, 40 70, 40 88 L40 156 C40 162, 46 166, 54 166 L86 166 C94 166, 100 162, 100 156 L100 88 C100 70, 88 58, 78 46 Z"
                          fill="#D99B26"
                          stroke="#B88528"
                          strokeWidth="1.2"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Packaging Size Selector Chips (Bilingual: 1 kg / 1 கிலோ, ½ kg / அரை கிலோ, ¼ kg / கால் கிலோ) */}
                  <div
                    style={{
                      display: "flex",
                      gap: "6px",
                      marginBottom: "12px",
                      flexWrap: "wrap",
                    }}
                  >
                    {product.sizes.map((s, idx) => (
                      <button
                        key={s.label}
                        onClick={() => handleSelectSize(product.id, idx)}
                        style={{
                          padding: "4px 10px",
                          fontSize: "11px",
                          fontWeight: 600,
                          borderRadius: "6px",
                          cursor: "pointer",
                          backgroundColor:
                            activeSizeIdx === idx ? "#141612" : "#FAF8F5",
                          color: activeSizeIdx === idx ? "#FFFFFF" : "#555750",
                          border:
                            activeSizeIdx === idx
                              ? "1px solid #141612"
                              : "1px solid #EBE7DF",
                          transition: "all 0.15s",
                        }}
                      >
                        {isTa ? s.labelTa : s.label}
                      </button>
                    ))}
                  </div>

                  {/* Brand Tag */}
                  <span
                    style={{
                      fontSize: "10px",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "#9E6F1B",
                      fontWeight: 700,
                      display: "block",
                      marginBottom: "4px",
                    }}
                  >
                    {isTa ? product.brandTa : product.brand}
                  </span>

                  {/* Product Title */}
                  <h3
                    className="font-inter"
                    style={{
                      fontSize: "16px",
                      fontWeight: 700,
                      color: "#141612",
                      marginBottom: "4px",
                      lineHeight: 1.3,
                    }}
                  >
                    {isTa ? product.nameTa : product.nameEn}
                  </h3>

                  {/* Subtitle (cross-language subtitle for quick recognition) */}
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#84877E",
                      marginBottom: "12px",
                    }}
                  >
                    {isTa ? product.nameEn : product.nameTa}
                  </p>

                  {/* Pricing & Rating Row */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: "16px",
                    }}
                  >
                    {/* Price and Original MRP Strikethrough */}
                    <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                      <span
                        style={{
                          fontSize: "19px",
                          fontWeight: 800,
                          color: "#141612",
                        }}
                      >
                        ₹{currentSize.price}
                      </span>

                      <span
                        style={{
                          fontSize: "12.5px",
                          color: "#84877E",
                          textDecoration: "line-through",
                        }}
                      >
                        ₹{currentSize.originalPrice}
                      </span>

                      <span
                        style={{
                          fontSize: "10.5px",
                          fontWeight: 700,
                          color: "#166534",
                          backgroundColor: "#E6F8EB",
                          padding: "2px 6px",
                          borderRadius: "4px",
                        }}
                      >
                        {discountPct}% OFF
                      </span>
                    </div>

                    {/* Star Rating & Review Count */}
                    <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                      <span style={{ color: "#E5A93C", fontSize: "12px" }}>★★★★★</span>
                      <span style={{ fontSize: "11.5px", fontWeight: 700, color: "#141612" }}>
                        {product.rating}
                      </span>
                      <span style={{ fontSize: "11px", color: "#84877E" }}>
                        ({product.reviewCount})
                      </span>
                    </div>
                  </div>

                  {/* Add to Cart + Direct WhatsApp Order CTA Row */}
                  <div style={{ marginTop: "auto", display: "flex", gap: "8px", alignItems: "center" }}>
                    {(() => {
                      const cartKey = `${product.id}__${currentSize.sizeKey}`;
                      const existingInCart = cartItems.find((c) => c.key === cartKey);

                      if (existingInCart) {
                        return (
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
                              height: "44px",
                              boxSizing: "border-box",
                              boxShadow:
                                "0 4px 12px rgba(22, 101, 52, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.22)",
                              transition: "all 0.2s ease",
                            }}
                          >
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(cartKey, existingInCart.quantity - 1)
                              }
                              aria-label={isTa ? "குறைக்க" : "Decrease quantity"}
                              style={{
                                width: "34px",
                                height: "34px",
                                borderRadius: "7px",
                                border: "1px solid rgba(255, 255, 255, 0.22)",
                                backgroundColor: "rgba(255, 255, 255, 0.14)",
                                color: "#FFFFFF",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: "pointer",
                                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.18)",
                                transition: "background-color 0.15s ease",
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.26)";
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.14)";
                              }}
                            >
                              <Minus size={14} strokeWidth={2.4} />
                            </button>

                            <button
                              type="button"
                              onClick={openCart}
                              style={{
                                flex: 1,
                                background: "none",
                                border: "none",
                                color: "#FFFFFF",
                                fontSize: "12.5px",
                                fontWeight: 700,
                                letterSpacing: "0.02em",
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: "6px",
                                textShadow: "0 1px 1px rgba(0, 0, 0, 0.18)",
                              }}
                            >
                              <ShoppingBag size={14} strokeWidth={2.2} />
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
                                width: "34px",
                                height: "34px",
                                borderRadius: "7px",
                                border: "1px solid rgba(255, 255, 255, 0.22)",
                                backgroundColor: "rgba(255, 255, 255, 0.14)",
                                color: "#FFFFFF",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: "pointer",
                                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.18)",
                                transition: "background-color 0.15s ease",
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.26)";
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.14)";
                              }}
                            >
                              <Plus size={14} strokeWidth={2.4} />
                            </button>
                          </div>
                        );
                      }

                      return (
                        <button
                          type="button"
                          onClick={() =>
                            addToCart({
                              key: cartKey,
                              productId: product.id,
                              nameEn: product.nameEn,
                              nameTa: product.nameTa,
                              variantEn: currentSize.label,
                              variantTa: currentSize.labelTa,
                              price: currentSize.price,
                              originalPrice: currentSize.originalPrice,
                              image: product.image,
                            })
                          }
                          className="btn-cta"
                          style={{
                            flex: 1,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "8px",
                            background:
                              "linear-gradient(135deg, #B88528 0%, #D99B26 52%, #9E6F1B 100%)",
                            color: "#FFFFFF",
                            border: "1px solid #9A6C18",
                            borderRadius: "10px",
                            height: "44px",
                            padding: "0 14px",
                            fontSize: "13px",
                            fontWeight: 700,
                            letterSpacing: "0.02em",
                            cursor: "pointer",
                            boxSizing: "border-box",
                            boxShadow:
                              "0 4px 12px rgba(158, 111, 27, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.3)",
                            textShadow: "0 1px 1px rgba(0, 0, 0, 0.15)",
                            transition: "all 0.2s ease",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = "translateY(-1px)";
                            e.currentTarget.style.boxShadow =
                              "0 6px 16px rgba(158, 111, 27, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.38)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = "translateY(0)";
                            e.currentTarget.style.boxShadow =
                              "0 4px 12px rgba(158, 111, 27, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.3)";
                          }}
                        >
                          <ShoppingBag size={15} strokeWidth={2.2} />
                          <span>{isTa ? "கார்ட்டில் சேர்" : "Add to Cart"}</span>
                        </button>
                      );
                    })()}

                    <a
                      href={createProductOrderUrl({
                        productName: isTa ? product.nameTa : product.nameEn,
                        variant: isTa ? currentSize.labelTa : currentSize.label,
                        displayedPrice: currentSize.price,
                        language: isTa ? "ta" : "en",
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={isTa ? "வாட்ஸ்அப்பில் உடனே ஆர்டர் செய்க" : "Order this item on WhatsApp"}
                      aria-label={isTa ? "வாட்ஸ்அப்பில் உடனே ஆர்டர் செய்க" : "Order this item on WhatsApp"}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background:
                          "linear-gradient(180deg, #F5FBF7 0%, #E6F4EB 100%)",
                        color: "#166534",
                        border: "1px solid #B7DFC2",
                        borderRadius: "10px",
                        width: "44px",
                        height: "44px",
                        flexShrink: 0,
                        textDecoration: "none",
                        boxSizing: "border-box",
                        boxShadow:
                          "0 2px 8px rgba(22, 101, 52, 0.08), inset 0 1px 0 #FFFFFF",
                        transition: "all 0.2s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "translateY(-1px)";
                        e.currentTarget.style.borderColor = "#8EC79E";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "translateY(0)";
                        e.currentTarget.style.borderColor = "#B7DFC2";
                      }}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                      </svg>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <style jsx>{`
        @media (max-width: 640px) {
          .bestsellers-product-grid {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
          :global(.lux-product-card) {
            padding: 16px 14px !important;
          }
        }
      `}</style>
    </section>
  );
}
