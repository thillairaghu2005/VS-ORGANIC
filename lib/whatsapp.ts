/** Central configuration for every WhatsApp enquiry link. */
export const BUSINESS_WHATSAPP_NUMBER = "919150766377";

export type WhatsAppOrder = {
  productName: string;
  variant?: string;
  quantity?: number;
  displayedPrice?: number;
  language?: "en" | "ta";
};

function validPhoneNumber(phone: string) {
  return /^\d{8,15}$/.test(phone);
}

export function createWhatsAppUrl(message: string, phone = BUSINESS_WHATSAPP_NUMBER) {
  if (!validPhoneNumber(phone)) {
    throw new Error("WhatsApp is not configured with a valid business number.");
  }
  if (!message.trim()) {
    throw new Error("A WhatsApp message is required.");
  }
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function createProductOrderUrl({
  productName,
  variant,
  quantity,
  displayedPrice,
  language = "en",
}: WhatsAppOrder) {
  if (!productName.trim()) {
    throw new Error("Product information is unavailable. Please contact us directly.");
  }
  const lines = language === "ta"
    ? [
        "வணக்கம்! கீழ்க்கண்ட தயாரிப்பை பற்றி அறிய விரும்புகிறேன்.",
        "",
        `தயாரிப்பு: ${productName}`,
        ...(variant ? [`வகை / அளவு: ${variant}`] : []),
        ...(quantity ? [`அளவு: ${quantity}`] : []),
        ...(displayedPrice !== undefined ? [`காட்டப்படும் விலை: ₹${displayedPrice}`] : []),
        "",
        "தயவுசெய்து இருப்பு மற்றும் டெலிவரி விவரங்களை உறுதிப்படுத்தவும். இந்தக் கோரிக்கையை அனுப்ப WhatsApp-இல் Send-ஐ அழுத்தவும்.",
      ]
    : [
        "Hello! I am interested in the following product.",
        "",
        `Product: ${productName}`,
        ...(variant ? [`Variant: ${variant}`] : []),
        ...(quantity ? [`Quantity: ${quantity}`] : []),
        ...(displayedPrice !== undefined ? [`Displayed Price: ₹${displayedPrice}`] : []),
        "",
        "Please confirm availability and delivery details. Please press Send in WhatsApp to submit this enquiry.",
      ];
  return createWhatsAppUrl(lines.join("\n"));
}

export function createGeneralEnquiryUrl(language: "en" | "ta" = "en") {
  return createWhatsAppUrl(
    language === "ta"
      ? "வணக்கம் VS Organic, தயாரிப்புகள் மற்றும் கிடைக்கும் அளவுகள் பற்றி அறிய விரும்புகிறேன். இந்தக் கோரிக்கையை அனுப்ப WhatsApp-இல் Send-ஐ அழுத்தவும்."
      : "Hello VS Organic, I would like to ask about your products and available pack sizes. Please press Send in WhatsApp to submit this enquiry."
  );
}

export type CartOrderItem = {
  nameEn: string;
  nameTa: string;
  variantEn: string;
  variantTa: string;
  price: number;
  quantity: number;
};

export function createCartOrderUrl(
  items: CartOrderItem[],
  language: "en" | "ta" = "en"
) {
  if (!items.length) {
    return createGeneralEnquiryUrl(language);
  }

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const itemLines = items.map((item, idx) => {
    const name = language === "ta" ? item.nameTa : item.nameEn;
    const variant = language === "ta" ? item.variantTa : item.variantEn;
    const lineTotal = item.price * item.quantity;
    return `${idx + 1}. ${name} (${variant}) × ${item.quantity} — ₹${item.price} = ₹${lineTotal}`;
  });

  const lines =
    language === "ta"
      ? [
          "வணக்கம் VS Organic! கீழ்க்கண்ட பொருட்களை ஆர்டர் செய்ய விரும்புகிறேன்:",
          "",
          ...itemLines,
          "",
          `மொத்த பொருட்கள்: ${totalItems}`,
          `மொத்த தொகை: ₹${totalAmount}`,
          "",
          "தயவுசெய்து இருப்பு மற்றும் டெலிவரி விவரங்களை உறுதிப்படுத்தவும்.",
        ]
      : [
          "Hello VS Organic! I would like to place an order for the following items:",
          "",
          ...itemLines,
          "",
          `Total Items: ${totalItems}`,
          `Total Amount: ₹${totalAmount}`,
          "",
          "Please confirm availability and delivery details.",
        ];

  return createWhatsAppUrl(lines.join("\n"));
}
