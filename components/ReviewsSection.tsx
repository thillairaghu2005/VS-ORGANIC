"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Star, CheckCircle2, MapPin, Quote, MessageSquarePlus, X } from "lucide-react";

interface ReviewItem {
  id: string;
  nameEn: string;
  nameTa: string;
  locationEn: string;
  locationTa: string;
  productEn: string;
  productTa: string;
  rating: number;
  dateEn: string;
  dateTa: string;
  commentEn: string;
  commentTa: string;
  verifiedLabelEn: string;
  verifiedLabelTa: string;
}

const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: "r1",
    nameEn: "Lakshmi Narayanan",
    nameTa: "லட்சுமி நாராயணன்",
    locationEn: "Old Perungalathur, Chennai",
    locationTa: "பழைய பெருங்களத்தூர், சென்னை",
    productEn: "Groundnut Oil (5 Litre)",
    productTa: "மரச்செக்கு கடலை எண்ணெய் (5 லிட்டர்)",
    rating: 5,
    dateEn: "2 weeks ago",
    dateTa: "2 வாரங்களுக்கு முன்",
    commentEn:
      "We switched to VS Organic's wood-pressed groundnut oil a year ago. Zero foam while deep frying, authentic nutty aroma, and the 5 Litre can is great value for our family.",
    commentTa:
      "கடந்த ஒரு வருடமாக வி.எஸ் ஆர்கானிக் மரச்செக்கு கடலை எண்ணெய் பயன்படுத்துகிறோம். வறுக்கும்போது நுரை வராது, இயற்கை மணம் அருமையாக உள்ளது.",
    verifiedLabelEn: "Verified Store Buyer",
    verifiedLabelTa: "உறுதிப்படுத்தப்பட்ட வாடிக்கையாளர்",
  },
  {
    id: "r2",
    nameEn: "Karthik Subramanian",
    nameTa: "கார்த்திக் சுப்பிரமணியன்",
    locationEn: "Tambaram, Chennai",
    locationTa: "தாம்பரம், சென்னை",
    productEn: "Sesame Oil (1 Litre)",
    productTa: "மரச்செக்கு நல்லெண்ணெய் (1 லிட்டர்)",
    rating: 5,
    dateEn: "1 month ago",
    dateTa: "1 மாதத்திற்கு முன்",
    commentEn:
      "The palm jaggery sesame oil smells just like traditional village chekku nallennai. Works wonderfully for idli podi, pickles, and weekly oil baths.",
    commentTa:
      "பனைவெல்லம் சேர்த்த நல்லெண்ணெய் பாரம்பரிய கிராமத்து செக்கு எண்ணெய் போல் மணமாக உள்ளது. இட்லி பொடி மற்றும் ஊறுகாய்க்கு மிகவும் சிறந்தது.",
    verifiedLabelEn: "Verified WhatsApp Order",
    verifiedLabelTa: "வாட்ஸ்அப் ஆர்டர்",
  },
  {
    id: "r3",
    nameEn: "Meenakshi Sundaram",
    nameTa: "மீனாட்சி சுந்தரம்",
    locationEn: "KR Puram, Bengaluru",
    locationTa: "கே.ஆர்.புரம், பெங்களூரு",
    productEn: "Pure Cow Ghee & Karuppatti",
    productTa: "பசு நெய் & பனை கருப்பட்டி",
    rating: 5,
    dateEn: "3 weeks ago",
    dateTa: "3 வாரங்களுக்கு முன்",
    commentEn:
      "So glad they have a branch in KR Puram! The danedar cow ghee and Udangudi palm karuppatti are 100% pure with zero white sugar.",
    commentTa:
      "பெங்களூரு கே.ஆர்.புரத்தில் கிளை இருப்பது மிகவும் வசதியாக உள்ளது. மணல் மணலான பசு நெய்யும் பனை கருப்பட்டியும் 100% சுத்தமாக உள்ளன.",
    verifiedLabelEn: "Verified Branch Buyer",
    verifiedLabelTa: "கிளை வாடிக்கையாளர்",
  },
  {
    id: "r4",
    nameEn: "Senthil Kumar",
    nameTa: "செந்தில் குமார்",
    locationEn: "Thiruporur, OMR",
    locationTa: "திருப்போரூர், OMR",
    productEn: "Coconut Oil (500ml & 1 Litre)",
    productTa: "கொப்பரை தேங்காய் எண்ணெய்",
    rating: 5,
    dateEn: "1 month ago",
    dateTa: "1 மாதத்திற்கு முன்",
    commentEn:
      "Sulphur-free copra coconut oil stays crystal clear and has a mild natural coconut fragrance. We use it for both cooking and baby massage.",
    commentTa:
      "சல்பர் இல்லாத கொப்பரை தேங்காய் எண்ணெய் தெளிவாகவும் இயற்கை வாசனையோடும் உள்ளது. சமையல் மற்றும் குழந்தை மசாஜுக்கு பயன்படுத்துகிறோம்.",
    verifiedLabelEn: "Verified Store Buyer",
    verifiedLabelTa: "உறுதிப்படுத்தப்பட்ட வாடிக்கையாளர்",
  },
  {
    id: "r5",
    nameEn: "Annapoorna Super Market",
    nameTa: "அன்னபூர்ணா சூப்பர் மார்க்கெட்",
    locationEn: "Mudichur, Chennai",
    locationTa: "முடிச்சூர், சென்னை",
    productEn: "15kg / 16L Commercial Tins",
    productTa: "15 கிலோ / 16 லிட்டர் வணிக டின்",
    rating: 5,
    dateEn: "2 months ago",
    dateTa: "2 மாதங்களுக்கு முன்",
    commentEn:
      "Consistent batch quality and direct mill-gate wholesale pricing. Our regular customers specifically ask for VS Organic chekku oils every week.",
    commentTa:
      "ஒவ்வொரு பேட்சும் ஒரே தரத்துடன் நேரடி ஆலை மொத்த விலையில் கிடைக்கிறது. எங்கள் கடை வாடிக்கையாளர்கள் தொடர்ந்து கேட்கிறார்கள்.",
    verifiedLabelEn: "Wholesale Partner",
    verifiedLabelTa: "மொத்த விற்பனை கூட்டாளர்",
  },
  {
    id: "r6",
    nameEn: "Priya Venkataraman",
    nameTa: "பிரியா வெங்கட்ராமன்",
    locationEn: "Kalpakkam Township",
    locationTa: "கல்பாக்கம் டவுன்ஷிப்",
    productEn: "Country Sugar & Toor Dal",
    productTa: "நாட்டு சர்க்கரை & துவரம் பருப்பு",
    rating: 5,
    dateEn: "3 weeks ago",
    dateTa: "3 வாரங்களுக்கு முன்",
    commentEn:
      "Unpolished toor dal cooks very fast and the country sugar dissolves cleanly in filter coffee without any grit. Friendly staff at the Anupuram store.",
    commentTa:
      "பாலீஷ் இல்லாத துவரம் பருப்பு விரைவாக வேகிறது. நாட்டு சர்க்கரை காபியில் மண் இல்லாமல் எளிதாக கரைகிறது.",
    verifiedLabelEn: "Verified Store Buyer",
    verifiedLabelTa: "உறுதிப்படுத்தப்பட்ட வாடிக்கையாளர்",
  },
];

export default function ReviewsSection() {
  const { language } = useLanguage();
  const isTa = language === "ta";

  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);
  const [showForm, setShowForm] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [product, setProduct] = useState("Groundnut Oil");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    const newReview: ReviewItem = {
      id: `user-${Date.now()}`,
      nameEn: name.trim(),
      nameTa: name.trim(),
      locationEn: location.trim() || "Chennai",
      locationTa: location.trim() || "சென்னை",
      productEn: product,
      productTa: product,
      rating,
      dateEn: "Just now",
      dateTa: "இப்போது",
      commentEn: comment.trim(),
      commentTa: comment.trim(),
      verifiedLabelEn: "Customer Review",
      verifiedLabelTa: "வாடிக்கையாளர் கருத்து",
    };

    setReviews((prev) => [newReview, ...prev]);
    setName("");
    setLocation("");
    setProduct("Groundnut Oil");
    setRating(5);
    setComment("");
    setShowForm(false);
    setSubmittedNotice(true);
    setTimeout(() => setSubmittedNotice(false), 4000);
  };

  const averageRating = (
    reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
  ).toFixed(1);

  return (
    <section
      id="reviews"
      style={{
        paddingTop: "72px",
        paddingBottom: "76px",
        backgroundColor: "#FFFFFF",
        borderTop: "1px solid #ECE7DD",
      }}
    >
      <div className="site-container">
        {/* Section Header */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "20px",
            marginBottom: "36px",
          }}
        >
          <div style={{ maxWidth: "640px" }}>
            <span className="eyebrow-text" style={{ display: "block", marginBottom: "8px" }}>
              {isTa ? "வாடிக்கையாளர் கருத்துகள்" : "CUSTOMER REVIEWS"}
            </span>
            <h2
              className="font-serif"
              style={{
                fontSize: "clamp(26px, 3.6vw, 36px)",
                fontWeight: 700,
                color: "#141612",
                lineHeight: 1.2,
                marginBottom: "10px",
              }}
            >
              {isTa
                ? "குடும்பங்கள் மற்றும் வணிகர்களின் நம்பிக்கை"
                : "Trusted by Families & Retail Partners"}
            </h2>
            <p style={{ fontSize: "14.5px", color: "#6B6E66", lineHeight: 1.6, margin: 0 }}>
              {isTa
                ? "சென்னை, தமிழ்நாடு மற்றும் பெங்களூரு கிளைகளில் நேரடியாக வாங்கும் வாடிக்கையாளர்களின் அனுபவங்கள்."
                : "Real feedback from households, supermarkets, and regular buyers across our 9 branches."}
            </p>
          </div>

          {/* Rating Summary + Write Review CTA */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                padding: "10px 16px",
                borderRadius: "12px",
                border: "1px solid #ECE7DD",
                backgroundColor: "#FFFFFF",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "2px", color: "#D99B26" }}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={15} fill="#D99B26" color="#D99B26" />
                ))}
              </div>
              <span style={{ fontSize: "15px", fontWeight: 800, color: "#141612" }}>
                {averageRating} / 5
              </span>
              <span style={{ fontSize: "12px", color: "#6B6E66" }}>
                ({reviews.length} {isTa ? "கருத்துகள்" : "reviews"})
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowForm((v) => !v)}
              className="btn-cta btn-cta-secondary btn-cta-sm"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "7px",
                padding: "10px 16px",
              }}
            >
              {showForm ? <X size={15} /> : <MessageSquarePlus size={15} />}
              <span>
                {showForm
                  ? isTa
                    ? "மூடு"
                    : "Close"
                  : isTa
                  ? "கருத்து எழுத"
                  : "Write a Review"}
              </span>
            </button>
          </div>
        </div>

        {/* Submission Confirmation Banner */}
        {submittedNotice && (
          <div
            style={{
              marginBottom: "24px",
              padding: "12px 16px",
              borderRadius: "10px",
              border: "1px solid #C8EEDB",
              backgroundColor: "#F2FBF5",
              color: "#166534",
              fontSize: "13px",
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <CheckCircle2 size={16} />
            <span>
              {isTa
                ? "உங்கள் கருத்துக்கு நன்றி! உங்கள் மதிப்பாய்வு சேர்க்கப்பட்டது."
                : "Thank you for your feedback! Your review has been added."}
            </span>
          </div>
        )}

        {/* Inline Review Form */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            style={{
              marginBottom: "32px",
              padding: "24px",
              borderRadius: "14px",
              border: "1px solid #ECE7DD",
              backgroundColor: "#FFFFFF",
              boxShadow: "0 4px 16px rgba(0,0,0,0.03)",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "14px",
                marginBottom: "14px",
              }}
            >
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#141612",
                    marginBottom: "6px",
                  }}
                >
                  {isTa ? "உங்கள் பெயர் *" : "Your Name *"}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={isTa ? "எ.கா. ரமேஷ்" : "e.g. Ramesh K"}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: "8px",
                    border: "1px solid #DCD7CC",
                    fontSize: "13.5px",
                    color: "#141612",
                    backgroundColor: "#FFFFFF",
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#141612",
                    marginBottom: "6px",
                  }}
                >
                  {isTa ? "ஊர் / பகுதி" : "City / Area"}
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder={isTa ? "எ.கா. தாம்பரம், சென்னை" : "e.g. Tambaram, Chennai"}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: "8px",
                    border: "1px solid #DCD7CC",
                    fontSize: "13.5px",
                    color: "#141612",
                    backgroundColor: "#FFFFFF",
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#141612",
                    marginBottom: "6px",
                  }}
                >
                  {isTa ? "வாங்கிய பொருள்" : "Product Purchased"}
                </label>
                <select
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: "8px",
                    border: "1px solid #DCD7CC",
                    fontSize: "13.5px",
                    color: "#141612",
                    backgroundColor: "#FFFFFF",
                  }}
                >
                  <option value="Groundnut Oil">Groundnut Oil</option>
                  <option value="Sesame Oil">Sesame Oil</option>
                  <option value="Coconut Oil">Coconut Oil</option>
                  <option value="Pure Cow Ghee">Pure Cow Ghee</option>
                  <option value="Palm Jaggery (Karuppatti)">Palm Jaggery (Karuppatti)</option>
                  <option value="Country Sugar & Dals">Country Sugar &amp; Dals</option>
                </select>
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#141612",
                    marginBottom: "6px",
                  }}
                >
                  {isTa ? "மதிப்பீடு" : "Rating"}
                </label>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", paddingTop: "6px" }}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`Rate ${star} stars`}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        padding: "2px",
                      }}
                    >
                      <Star
                        size={20}
                        fill={star <= rating ? "#D99B26" : "none"}
                        color={star <= rating ? "#D99B26" : "#B8B5AC"}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ marginBottom: "14px" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "#141612",
                  marginBottom: "6px",
                }}
              >
                {isTa ? "உங்கள் கருத்து *" : "Your Review *"}
              </label>
              <textarea
                required
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={
                  isTa
                    ? "தரம், மணம் மற்றும் டெலிவரி பற்றிய உங்கள் அனுபவத்தை பகிரவும்..."
                    : "Share your experience with product quality, aroma, and service..."
                }
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "8px",
                  border: "1px solid #DCD7CC",
                  fontSize: "13.5px",
                  color: "#141612",
                  backgroundColor: "#FFFFFF",
                  resize: "vertical",
                }}
              />
            </div>

            <button type="submit" className="btn-cta btn-cta-primary btn-cta-sm">
              {isTa ? "கருத்தை சமர்ப்பிக்கவும்" : "Submit Review"}
            </button>
          </form>
        )}

        {/* Reviews Grid */}
        <div className="reviews-grid">
          {reviews.map((review) => (
            <article
              key={review.id}
              style={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #ECE7DD",
                borderRadius: "16px",
                padding: "22px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "16px",
                boxShadow: "0 2px 12px rgba(0, 0, 0, 0.02)",
              }}
            >
              <div>
                {/* Top Row: Stars & Quote */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "12px",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "3px" }}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={14}
                        fill={star <= review.rating ? "#D99B26" : "none"}
                        color={star <= review.rating ? "#D99B26" : "#D4CFC4"}
                      />
                    ))}
                  </div>
                  <Quote size={18} color="#DCD7CC" />
                </div>

                {/* Product Tag */}
                <span
                  style={{
                    display: "inline-block",
                    fontSize: "11px",
                    fontWeight: 700,
                    color: "#9E6F1B",
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #ECE7DD",
                    borderRadius: "999px",
                    padding: "3px 10px",
                    marginBottom: "10px",
                  }}
                >
                  {isTa ? review.productTa : review.productEn}
                </span>

                {/* Review Text */}
                <p
                  style={{
                    fontSize: "13.5px",
                    lineHeight: 1.6,
                    color: "#3F413B",
                    margin: 0,
                  }}
                >
                  &ldquo;{isTa ? review.commentTa : review.commentEn}&rdquo;
                </p>
              </div>

              {/* Reviewer Footer */}
              <div
                style={{
                  borderTop: "1px solid #F1EDE4",
                  paddingTop: "12px",
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "space-between",
                  gap: "10px",
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: "13.5px",
                      fontWeight: 700,
                      color: "#141612",
                      marginBottom: "2px",
                    }}
                  >
                    {isTa ? review.nameTa : review.nameEn}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      fontSize: "11.5px",
                      color: "#6B6E66",
                    }}
                  >
                    <MapPin size={11} />
                    <span>{isTa ? review.locationTa : review.locationEn}</span>
                  </div>
                </div>

                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "4px",
                      fontSize: "10.5px",
                      fontWeight: 600,
                      color: "#166534",
                    }}
                  >
                    <CheckCircle2 size={12} />
                    <span>{isTa ? review.verifiedLabelTa : review.verifiedLabelEn}</span>
                  </span>
                  <div style={{ fontSize: "10.5px", color: "#8C8E86", marginTop: "2px" }}>
                    {isTa ? review.dateTa : review.dateEn}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style jsx>{`
        .reviews-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }
        @media (max-width: 1024px) {
          .reviews-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 640px) {
          .reviews-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
