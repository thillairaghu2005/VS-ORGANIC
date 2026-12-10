"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import {
  MapPin,
  Phone,
  Clock,
  Building2,
  Truck,
  Store,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  ChevronRight,
  ArrowRight,
  Navigation,
} from "lucide-react";

interface Branch {
  id: string;
  nameEn: string;
  nameTa: string;
  region: "Main Branch" | "Chennai & TN" | "Bengaluru";
  cityEn: string;
  cityTa: string;
  addressEn: string;
  addressTa: string;
  hubTypeEn: string;
  hubTypeTa: string;
  contact: string;
  timingsEn: string;
  timingsTa: string;
  focusEn: string;
  focusTa: string;
  badge: string;
  badgeTa: string;
  badgeColor: string;
}

const BRANCHES_DATA: Branch[] = [
  {
    id: "b1",
    nameEn: "Parvathi Nagar, Mudichur (Main Branch)",
    nameTa: "பார்வதி நகர், முடிச்சூர் (முதன்மை கிளை)",
    region: "Main Branch",
    cityEn: "Old Perungalathur, Chennai - 600048",
    cityTa: "பழைய பெருங்களத்தூர், சென்னை - 600048",
    addressEn: "No. 24, Mudichur Road, Parvathi Nagar, Old Perungalathur, Chennai - 600048",
    addressTa: "எண். 24, முடிச்சூர் ரோடு, பார்வதி நகர், பழைய பெருங்களத்தூர், சென்னை - 600048",
    hubTypeEn: "Main Branch & Direct Mill Store",
    hubTypeTa: "முதன்மை கிளை & நேரடி ஆலை விற்பனையகம்",
    contact: "9150766377",
    timingsEn: "Mon – Sun: 8:00 AM – 9:00 PM",
    timingsTa: "திங்கள் – ஞாயிறு: காலை 8:00 – இரவு 9:00",
    focusEn: "Headquarters & flagship outlet for wood-pressed chekku oils, pure cow ghee, jaggery, and wholesale orders.",
    focusTa: "மரச்செக்கு எண்ணெய்கள், சுத்தமான பசு நெய், வெல்லம் மற்றும் மொத்த ஆர்டர்களுக்கான முதன்மை கிளை.",
    badge: "MAIN BRANCH",
    badgeTa: "முதன்மை கிளை",
    badgeColor: "#9E6F1B",
  },
  {
    id: "b2",
    nameEn: "Attcompany Stop",
    nameTa: "அட்டகம்பெனி ஸ்டாப் கிளை",
    region: "Chennai & TN",
    cityEn: "Mudichur, Tamil Nadu - 600048",
    cityTa: "முடிச்சூர், தமிழ்நாடு - 600048",
    addressEn: "No. 32, Attacompany Stop, Mudichur, Tamil Nadu - 600048",
    addressTa: "எண். 32, அட்டகம்பெனி ஸ்டாப், முடிச்சூர், தமிழ்நாடு - 600048",
    hubTypeEn: "Sub-Branch Retail Outlet",
    hubTypeTa: "துணை கிளை சில்லறை விற்பனையகம்",
    contact: "9655336376",
    timingsEn: "Mon – Sun: 8:30 AM – 8:30 PM",
    timingsTa: "திங்கள் – ஞாயிறு: காலை 8:30 – இரவு 8:30",
    focusEn: "Fresh cold-pressed oils, cow ghee, country sugar, and organic dals for Mudichur households.",
    focusTa: "முடிச்சூர் பகுதி குடும்பங்களுக்கான மரச்செக்கு எண்ணெய், பசு நெய் மற்றும் பருப்பு வகைகள்.",
    badge: "SUB BRANCH",
    badgeTa: "துணை கிளை",
    badgeColor: "#166534",
  },
  {
    id: "b3",
    nameEn: "New Perungalathur",
    nameTa: "புதிய பெருங்களத்தூர் கிளை",
    region: "Chennai & TN",
    cityEn: "Tambaram, Chennai",
    cityTa: "தாம்பரம், சென்னை",
    addressEn: "No. 2, Sathyamurthy Street, New Perungalathur, Tambaram, Chennai",
    addressTa: "எண். 2, சத்தியமூர்த்தி தெரு, புதிய பெருங்களத்தூர், தாம்பரம், சென்னை",
    hubTypeEn: "Sub-Branch Retail Outlet",
    hubTypeTa: "துணை கிளை சில்லறை விற்பனையகம்",
    contact: "9150766377",
    timingsEn: "Mon – Sun: 8:30 AM – 8:30 PM",
    timingsTa: "திங்கள் – ஞாயிறு: காலை 8:30 – இரவு 8:30",
    focusEn: "Convenient Tambaram & New Perungalathur pickup and local delivery for all VS Organic essentials.",
    focusTa: "புதிய பெருங்களத்தூர் & தாம்பரம் பகுதிகளுக்கான நேரடி விற்பனை மற்றும் டெலிவரி மையம்.",
    badge: "SUB BRANCH",
    badgeTa: "துணை கிளை",
    badgeColor: "#166534",
  },
  {
    id: "b4",
    nameEn: "Kamarajar, Old Perungalathur",
    nameTa: "காமராஜர் சாலை, பழைய பெருங்களத்தூர்",
    region: "Chennai & TN",
    cityEn: "Old Perungalathur, Tamil Nadu - 600063",
    cityTa: "பழைய பெருங்களத்தூர், தமிழ்நாடு - 600063",
    addressEn: "Kamaraj Road, New Perungalathur, Old Perungalathur, Tamil Nadu - 600063",
    addressTa: "காமராஜ் ரோடு, புதிய பெருங்களத்தூர், பழைய பெருங்களத்தூர், தமிழ்நாடு - 600063",
    hubTypeEn: "Sub-Branch Retail Outlet",
    hubTypeTa: "துணை கிளை சில்லறை விற்பனையகம்",
    contact: "9655336376",
    timingsEn: "Mon – Sun: 8:30 AM – 8:30 PM",
    timingsTa: "திங்கள் – ஞாயிறு: காலை 8:30 – இரவு 8:30",
    focusEn: "Daily household refills for groundnut, sesame, and coconut oils along with pure jaggery & pulses.",
    focusTa: "கடலை, நல்லெண்ணெய், தேங்காய் எண்ணெய் மற்றும் இயற்கை வெல்லம் நேரடி விற்பனை.",
    badge: "SUB BRANCH",
    badgeTa: "துணை கிளை",
    badgeColor: "#166534",
  },
  {
    id: "b5",
    nameEn: "Varadharajapuram",
    nameTa: "வரதராஜபுரம் கிளை",
    region: "Chennai & TN",
    cityEn: "Chennai - 600048",
    cityTa: "சென்னை - 600048",
    addressEn: "Krishna Nagar Rd, Varadharajapuram, Chennai - 600048",
    addressTa: "கிருஷ்ணா நகர் ரோடு, வரதராஜபுரம், சென்னை - 600048",
    hubTypeEn: "Sub-Branch Retail Outlet",
    hubTypeTa: "துணை கிளை சில்லறை விற்பனையகம்",
    contact: "9150766377",
    timingsEn: "Mon – Sun: 8:30 AM – 8:30 PM",
    timingsTa: "திங்கள் – ஞாயிறு: காலை 8:30 – இரவு 8:30",
    focusEn: "Serving Varadharajapuram & Mudichur neighborhoods with fresh chekku oils and pure cow ghee.",
    focusTa: "வரதராஜபுரம் பகுதிக்கு சுத்தமான மரச்செக்கு எண்ணெய் மற்றும் பசு நெய் விற்பனை.",
    badge: "SUB BRANCH",
    badgeTa: "துணை கிளை",
    badgeColor: "#166534",
  },
  {
    id: "b6",
    nameEn: "Kalpakkam",
    nameTa: "கல்பாக்கம் கிளை",
    region: "Chennai & TN",
    cityEn: "Anupuram, Kalpakkam",
    cityTa: "அனுபுரம், கல்பாக்கம்",
    addressEn: "Anupuram Main Road, Township (Opposite VS Complex)",
    addressTa: "அனுபுரம் மெயின் ரோடு, டவுன்ஷிப் (VS காம்ப்ளக்ஸ் எதிரில்)",
    hubTypeEn: "Sub-Branch Retail Outlet",
    hubTypeTa: "துணை கிளை சில்லறை விற்பனையகம்",
    contact: "9655336376",
    timingsEn: "Mon – Sun: 8:30 AM – 8:30 PM",
    timingsTa: "திங்கள் – ஞாயிறு: காலை 8:30 – இரவு 8:30",
    focusEn: "Full range of cold-pressed oils, karuppatti, pure cow ghee, and unpolished dals for Kalpakkam township.",
    focusTa: "கல்பாக்கம் மற்றும் அனுபுரம் டவுன்ஷிப் மக்களுக்கான அனைத்து ஆர்கானிக் தயாரிப்புகளும் கிடைக்கும்.",
    badge: "SUB BRANCH",
    badgeTa: "துணை கிளை",
    badgeColor: "#166534",
  },
  {
    id: "b7",
    nameEn: "Thiruporur",
    nameTa: "திருப்போரூர் கிளை",
    region: "Chennai & TN",
    cityEn: "Thiruporur, Tamil Nadu - 603110",
    cityTa: "திருப்போரூர், தமிழ்நாடு - 603110",
    addressEn: "38, OMR Rd, Opposite to Kailasanathar Malai Kovil Arch, Vadakku Mada Veethi, Thiruporur, Tamil Nadu - 603110",
    addressTa: "38, OMR ரோடு, கைலாசநாதர் மலை கோவில் வளைவு எதிரில், வடக்கு மாட வீதி, திருப்போரூர் - 603110",
    hubTypeEn: "Sub-Branch Retail Outlet",
    hubTypeTa: "துணை கிளை சில்லறை விற்பனையகம்",
    contact: "9150766377",
    timingsEn: "Mon – Sun: 8:30 AM – 8:30 PM",
    timingsTa: "திங்கள் – ஞாயிறு: காலை 8:30 – இரவு 8:30",
    focusEn: "OMR corridor retail store offering fresh chekku oils, deepam oil, jaggery, and cow ghee.",
    focusTa: "OMR சாலையில் மரச்செக்கு எண்ணெய், தீப எண்ணெய், கருப்பட்டி மற்றும் பசு நெய் விற்பனை.",
    badge: "SUB BRANCH",
    badgeTa: "துணை கிளை",
    badgeColor: "#166534",
  },
  {
    id: "b8",
    nameEn: "Bharati Nagar",
    nameTa: "பாரதி நகர் கிளை",
    region: "Chennai & TN",
    cityEn: "Tambaram, Chennai - 600048",
    cityTa: "தாம்பரம், சென்னை - 600048",
    addressEn: "Bharathi Nagar, Krishna Nagar, Tambaram, Chennai - 600048",
    addressTa: "பாரதி நகர், கிருஷ்ணா நகர், தாம்பரம், சென்னை - 600048",
    hubTypeEn: "Sub-Branch Retail Outlet",
    hubTypeTa: "துணை கிளை சில்லறை விற்பனையகம்",
    contact: "9655336376",
    timingsEn: "Mon – Sun: 8:30 AM – 8:30 PM",
    timingsTa: "திங்கள் – ஞாயிறு: காலை 8:30 – இரவு 8:30",
    focusEn: "Neighborhood store in Tambaram serving pure wood-pressed oils, ghee, and organic staples.",
    focusTa: "தாம்பரம் பாரதி நகர் பகுதி மக்களுக்கான நேரடி ஆர்கானிக் விற்பனையகம்.",
    badge: "SUB BRANCH",
    badgeTa: "துணை கிளை",
    badgeColor: "#166534",
  },
  {
    id: "b9",
    nameEn: "Bengaluru – KR Puram",
    nameTa: "பெங்களூரு – கே.ஆர் புரம் கிளை",
    region: "Bengaluru",
    cityEn: "Krishnarajapuram, Bengaluru - 560036",
    cityTa: "கிருஷ்ணராஜபுரம், பெங்களூரு - 560036",
    addressEn: "Basavanapura Main Rd, Nisarga Layout, SR Layout, Lakshmipuram, Krishnarajapuram, Bengaluru, Karnataka - 560036",
    addressTa: "பசவனபுரா மெயின் ரோடு, நிசர்கா லேஅவுட், SR லேஅவுட், லட்சுமிபுரம், கே.ஆர்.புரம், பெங்களூரு - 560036",
    hubTypeEn: "Bengaluru Regional Branch",
    hubTypeTa: "பெங்களூரு மண்டல கிளை",
    contact: "9150766377",
    timingsEn: "Mon – Sun: 8:30 AM – 9:00 PM",
    timingsTa: "திங்கள் – ஞாயிறு: காலை 8:30 – இரவு 9:00",
    focusEn: "Direct Bengaluru retail & wholesale supply of Tamil Nadu wood-pressed oils, cow ghee, and jaggery.",
    focusTa: "பெங்களூரு வாடிக்கையாளர்களுக்கு தமிழ்நாடு மரச்செக்கு எண்ணெய், பசு நெய் மற்றும் கருப்பட்டி நேரடி விநியோகம்.",
    badge: "BENGALURU BRANCH",
    badgeTa: "பெங்களூரு கிளை",
    badgeColor: "#141612",
  },
];

export default function BranchesSection() {
  const [selectedRegion, setSelectedRegion] = useState<"All" | "Main Branch" | "Chennai & TN" | "Bengaluru">("All");
  const { language } = useLanguage();
  const isTa = language === "ta";

  const filteredBranches =
    selectedRegion === "All"
      ? BRANCHES_DATA
      : BRANCHES_DATA.filter((b) => b.region === selectedRegion);

  const handleWhatsAppBranch = (branch: Branch) => {
    const text = isTa
      ? `வணக்கம்! வி.எஸ் ஆர்கானிக் கிளை: ${branch.nameTa} (${branch.cityTa}). சில்லறை / மொத்த டின் இருப்பு மற்றும் விநியோக விவரங்களை அறிய விரும்புகிறேன்.`
      : `Hello! I would like to inquire about current stock, retail packs, and 15kg / 16L commercial tins at VS Organic: ${branch.nameEn} (${branch.cityEn}).`;
    window.open(`https://wa.me/91${branch.contact}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <section
      id="branches"
      style={{
        paddingTop: "76px",
        paddingBottom: "84px",
        backgroundColor: "#FFFFFF",
        borderTop: "1px solid #ECE7DD",
        borderBottom: "1px solid #ECE7DD",
      }}
    >
      <div className="site-container">
        {/* Section Header */}
        <div
          style={{
            textAlign: "center",
            maxWidth: "780px",
            margin: "0 auto 40px auto",
          }}
        >
          <span className="eyebrow-text" style={{ display: "block", marginBottom: "8px" }}>
            {isTa ? "முதன்மை & துணை கிளைகள் நெட்வொர்க்" : "OUR MAIN & SUB-BRANCH NETWORK"}
          </span>

          <h2
            className="font-serif"
            style={{
              fontSize: "clamp(26px, 3.8vw, 38px)",
              fontWeight: 700,
              color: "#141612",
              lineHeight: 1.2,
              marginBottom: "12px",
            }}
          >
            {isTa ? "சென்னை, தமிழ்நாடு & பெங்களூரு நேரடி கிளைகள்" : "Visit Our Branches Across Chennai, TN & Bengaluru"}
          </h2>

          <p
            style={{
              fontSize: "14.5px",
              lineHeight: 1.6,
              color: "#6B6E66",
              margin: 0,
            }}
          >
            {isTa
              ? "முடிச்சூர் முதன்மை கிளை உட்பட பெருங்களத்தூர், தாம்பரம், கல்பாக்கம், திருப்போரூர் மற்றும் பெங்களூரு கே.ஆர்.புரம் கிளைகளில் நேரடி விற்பனை."
              : "Walk into our Mudichur Main Branch or any of our 8 sub-branches across Perungalathur, Tambaram, Kalpakkam, Thiruporur, and Bengaluru KR Puram."}
          </p>
        </div>

        {/* 4 Quick Stats Metrics Strip (Matching First-Half Feature Badges) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "16px",
            marginBottom: "36px",
          }}
          className="branches-metrics-strip"
        >
          <div
            style={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #ECE7DD",
              borderRadius: "14px",
              padding: "18px 20px",
              display: "flex",
              alignItems: "center",
              gap: "14px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.02)",
            }}
          >
            <div
              style={{
                width: "42px",
                height: "42px",
                borderRadius: "50%",
                backgroundColor: "#FAF4E8",
                border: "1px solid #ECE7DD",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#9E6F1B",
                flexShrink: 0,
              }}
            >
              <Building2 size={20} strokeWidth={2} />
            </div>
            <div>
              <span style={{ fontSize: "19px", fontWeight: 800, color: "#141612", lineHeight: 1.1, display: "block" }}>
                9 Branches
              </span>
              <span style={{ fontSize: "11.5px", color: "#6B6E66" }}>
                {isTa ? "1 முதன்மை + 8 துணை கிளைகள்" : "1 Main + 8 Sub-Branches"}
              </span>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #ECE7DD",
              borderRadius: "14px",
              padding: "18px 20px",
              display: "flex",
              alignItems: "center",
              gap: "14px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.02)",
            }}
          >
            <div
              style={{
                width: "42px",
                height: "42px",
                borderRadius: "50%",
                backgroundColor: "#FAF4E8",
                border: "1px solid #ECE7DD",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#9E6F1B",
                flexShrink: 0,
              }}
            >
              <Store size={20} strokeWidth={2} />
            </div>
            <div>
              <span style={{ fontSize: "19px", fontWeight: 800, color: "#141612", lineHeight: 1.1, display: "block" }}>
                {isTa ? "1 பெங்களூரு" : "1 Bengaluru"}
              </span>
              <span style={{ fontSize: "11.5px", color: "#6B6E66" }}>
                {isTa ? "கே.ஆர்.புரம் கிளை" : "KR Puram Branch"}
              </span>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #ECE7DD",
              borderRadius: "14px",
              padding: "18px 20px",
              display: "flex",
              alignItems: "center",
              gap: "14px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.02)",
            }}
          >
            <div
              style={{
                width: "42px",
                height: "42px",
                borderRadius: "50%",
                backgroundColor: "#FAF4E8",
                border: "1px solid #ECE7DD",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#9E6F1B",
                flexShrink: 0,
              }}
            >
              <Truck size={20} strokeWidth={2} />
            </div>
            <div>
              <span style={{ fontSize: "19px", fontWeight: 800, color: "#141612", lineHeight: 1.1, display: "block" }}>
                24 – 48h
              </span>
              <span style={{ fontSize: "11.5px", color: "#6B6E66" }}>
                {isTa ? "ஆலை நேரடி விநியோகம்" : "Direct Mill Freight"}
              </span>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #ECE7DD",
              borderRadius: "14px",
              padding: "18px 20px",
              display: "flex",
              alignItems: "center",
              gap: "14px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.02)",
            }}
          >
            <div
              style={{
                width: "42px",
                height: "42px",
                borderRadius: "50%",
                backgroundColor: "#E6F8EB",
                border: "1px solid #C8EEDB",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#166534",
                flexShrink: 0,
              }}
            >
              <ShieldCheck size={20} strokeWidth={2} />
            </div>
            <div>
              <span style={{ fontSize: "19px", fontWeight: 800, color: "#166534", lineHeight: 1.1, display: "block" }}>
                Zero Middlemen
              </span>
              <span style={{ fontSize: "11.5px", color: "#6B6E66" }}>
                {isTa ? "நேரடி ஆலை மில் விலை" : "Honest Mill-Gate Value"}
              </span>
            </div>
          </div>
        </div>

        {/* Region Filter Buttons (Matching ProductCatalog Category Pills) */}
        <div
          className="mobile-scroll-row"
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "10px",
            overflowX: "auto",
            paddingBottom: "6px",
            marginBottom: "36px",
            maxWidth: "100%",
          }}
        >
          <button
            onClick={() => setSelectedRegion("All")}
            className={`btn-cta ${selectedRegion === "All" ? "btn-cta-primary" : "btn-cta-secondary"} btn-cta-sm`}
            style={{ flexShrink: 0 }}
          >
            {isTa ? "அனைத்து 9 கிளைகள்" : "ALL 9 BRANCHES"}
          </button>

          <button
            onClick={() => setSelectedRegion("Main Branch")}
            className={`btn-cta ${selectedRegion === "Main Branch" ? "btn-cta-primary" : "btn-cta-secondary"} btn-cta-sm`}
            style={{ flexShrink: 0 }}
          >
            {isTa ? "முதன்மை கிளை (1)" : "MAIN BRANCH (1)"}
          </button>

          <button
            onClick={() => setSelectedRegion("Chennai & TN")}
            className={`btn-cta ${selectedRegion === "Chennai & TN" ? "btn-cta-primary" : "btn-cta-secondary"} btn-cta-sm`}
            style={{ flexShrink: 0 }}
          >
            {isTa ? "சென்னை & தமிழ்நாடு கிளைகள் (7)" : "CHENNAI & TN SUB-BRANCHES (7)"}
          </button>

          <button
            onClick={() => setSelectedRegion("Bengaluru")}
            className={`btn-cta ${selectedRegion === "Bengaluru" ? "btn-cta-primary" : "btn-cta-secondary"} btn-cta-sm`}
            style={{ flexShrink: 0 }}
          >
            {isTa ? "பெங்களூரு கிளை (1)" : "BENGALURU BRANCH (1)"}
          </button>
        </div>

        {/* 10 Branches Cards Grid (Luxora Editorial Cards with High Contrast) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            gap: "22px",
            width: "100%",
            marginBottom: "36px",
          }}
          className="branches-cards-grid"
        >
          {filteredBranches.map((branch) => {
            const bName = isTa ? branch.nameTa : branch.nameEn;
            const bCity = isTa ? branch.cityTa : branch.cityEn;
            const bAddress = isTa ? branch.addressTa : branch.addressEn;
            const bHub = isTa ? branch.hubTypeTa : branch.hubTypeEn;
            const bFocus = isTa ? branch.focusTa : branch.focusEn;
            const bTimings = isTa ? branch.timingsTa : branch.timingsEn;
            const bBadge = isTa ? branch.badgeTa : branch.badge;

            return (
              <div
                key={branch.id}
                className="lux-product-card"
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "16px",
                  padding: "24px 22px",
                  border: "1px solid #ECE7DD",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.03)",
                  position: "relative",
                  transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
              >
                <div>
                  {/* Top Bar: Location & Hub Badge */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "8px",
                      marginBottom: "14px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                      <MapPin size={13} color="#9E6F1B" strokeWidth={2.2} />
                      <span
                        style={{
                          fontSize: "11px",
                          fontWeight: 700,
                          color: "#9E6F1B",
                          textTransform: "uppercase",
                          letterSpacing: "0.06em",
                        }}
                      >
                        {bCity}
                      </span>
                    </div>

                    <span
                      style={{
                        fontSize: "9.5px",
                        fontWeight: 800,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        backgroundColor: "#FAF4E8",
                        color: branch.badgeColor,
                        padding: "3px 9px",
                        borderRadius: "12px",
                        border: "1px solid #ECE7DD",
                      }}
                    >
                      {bBadge}
                    </span>
                  </div>

                  {/* Branch Heading */}
                  <h3
                    className="font-serif"
                    style={{
                      fontSize: "20px",
                      fontWeight: 700,
                      color: "#141612",
                      lineHeight: 1.25,
                      marginBottom: "4px",
                    }}
                  >
                    {bName}
                  </h3>

                  {/* Hub Classification */}
                  <span
                    style={{
                      fontSize: "12px",
                      color: "#7E8079",
                      fontWeight: 600,
                      display: "block",
                      marginBottom: "10px",
                    }}
                  >
                    {bHub}
                  </span>

                  {/* Address */}
                  <p
                    style={{
                      fontSize: "12.5px",
                      color: "#6B6E66",
                      lineHeight: 1.5,
                      marginBottom: "14px",
                    }}
                  >
                    {bAddress}
                  </p>

                  {/* Operational Focus Box */}
                  <div
                    style={{
                      backgroundColor: "#FFFFFF",
                      borderRadius: "10px",
                      padding: "12px 14px",
                      border: "1px solid #EDE8DE",
                      marginBottom: "14px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "9.5px",
                        fontWeight: 800,
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        color: "#9E6F1B",
                        display: "block",
                        marginBottom: "3px",
                      }}
                    >
                      {isTa ? "முக்கிய சேவை" : "SPECIALIZATION & ROLE"}
                    </span>
                    <p
                      style={{
                        fontSize: "12px",
                        color: "#555750",
                        lineHeight: 1.45,
                        margin: 0,
                      }}
                    >
                      {bFocus}
                    </p>
                  </div>

                  {/* Operating Timings */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "7px",
                      fontSize: "11.5px",
                      color: "#7E8079",
                      marginBottom: "18px",
                    }}
                  >
                    <Clock size={13} color="#9E6F1B" strokeWidth={2} />
                    <span>{bTimings}</span>
                  </div>
                </div>

                {/* Bottom Actions: Call + WhatsApp Inquiry Buttons */}
                <div
                  style={{
                    paddingTop: "14px",
                    borderTop: "1px solid #F0EEE9",
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "8px",
                  }}
                >
                  <a
                    href={`tel:${branch.contact}`}
                    className="btn-cta btn-cta-secondary"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "6px",
                      padding: "9px 12px",
                      fontSize: "11.5px",
                      textDecoration: "none",
                    }}
                  >
                    <Phone size={12} strokeWidth={2} />
                    <span>{isTa ? "அழைக்க" : "Call Hub"}</span>
                  </a>

                  <button
                    onClick={() => handleWhatsAppBranch(branch)}
                    className="btn-cta btn-cta-primary"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "6px",
                      padding: "9px 12px",
                      fontSize: "11.5px",
                      cursor: "pointer",
                      border: "none",
                    }}
                  >
                    <MessageCircle size={12} strokeWidth={2} />
                    <span>{isTa ? "விசாரிக்க" : "Enquire"}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* South India Express Logistics Corridor Showcase (Editorial Strip) */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "16px",
            padding: "24px 30px",
            border: "1px solid #ECE7DD",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "20px",
            boxShadow: "0 4px 18px rgba(0, 0, 0, 0.02)",
          }}
          className="corridor-showcase-strip"
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <span
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                backgroundColor: "#FAF4E8",
                border: "1px solid #ECE7DD",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#9E6F1B",
                flexShrink: 0,
              }}
            >
              <Navigation size={20} strokeWidth={2} />
            </span>
            <div>
              <h4 style={{ fontSize: "14.5px", fontWeight: 700, color: "#141612", marginBottom: "3px" }}>
                {isTa
                  ? "தென்காசி ஆலை ⇄ சென்னை தினசரி நேரடி விரைவு சரக்கு இணைப்பு"
                  : "Tenkasi Production Mill ⇄ Chennai Daily Express Transit Corridor"}
              </h4>
              <p style={{ fontSize: "12px", color: "#6B6E66", margin: 0 }}>
                {isTa
                  ? "தென்காசி ஆலையிலிருந்து சென்னை மற்றும் கிளைகளுக்கு நேரடி விநியோகம் • 15kg டின் மொத்த ஆர்டர்கள் 24 முதல் 48 மணி நேரத்தில் வந்து சேரும்."
                  : "Seamless logistics bridging Tenkasi extraction with Chennai & retail stores within 24-48 hours."}
              </p>
            </div>
          </div>

          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <span
              style={{
                padding: "6px 14px",
                backgroundColor: "#FFFFFF",
                border: "1px solid #ECE7DD",
                borderRadius: "20px",
                fontSize: "11.5px",
                fontWeight: 700,
                color: "#141612",
              }}
            >
              🚚 Daily Mill Dispatches
            </span>
            <span
              style={{
                padding: "6px 14px",
                backgroundColor: "#E6F8EB",
                border: "1px solid #C8EEDB",
                borderRadius: "20px",
                fontSize: "11.5px",
                fontWeight: 700,
                color: "#166534",
              }}
            >
              ✓ 500+ Retail Partners
            </span>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 900px) {
          .branches-metrics-strip {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .corridor-showcase-strip {
            flex-direction: column !important;
            align-items: flex-start !important;
          }
        }
        @media (max-width: 520px) {
          .branches-metrics-strip {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 10px !important;
          }
          .branches-metrics-strip > div {
            padding: 12px 14px !important;
          }
          .branches-cards-grid {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
          :global(.branches-cards-grid .lux-product-card) {
            padding: 18px 16px !important;
          }
          .corridor-showcase-strip {
            padding: 18px 16px !important;
          }
        }
      `}</style>
    </section>
  );
}
