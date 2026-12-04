import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://vsorganic.in"),
  title: { default: "VS ORGANIC | Traditional Chekku Oils", template: "%s | VS ORGANIC" },
  description:
    "VS Organic chekku oil - Founded in 2018. Quality cold-pressed groundnut oil, sesame oil, coconut oil, pure cow ghee, and organic jaggery. Serving households, retailers, and wholesale across 10 branches in Bengaluru & South India.",
  keywords: [
    "VS Organic",
    "Chekku Oil",
    "Cold Pressed Oil",
    "Groundnut Oil",
    "Sesame Oil",
    "Coconut Oil",
    "Ghee",
    "Jaggery",
    "Wholesale Chekku Oil",
    "Wood Pressed Oil",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "VS Organic",
    title: "VS ORGANIC | Traditional Chekku Oils",
    description: "Traditional wood-pressed oils and organic kitchen essentials.",
  },
  twitter: { card: "summary", title: "VS ORGANIC | Traditional Chekku Oils" },
  manifest: "/manifest.webmanifest",
  formatDetection: {
    telephone: true,
    date: false,
    address: true,
    email: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#FAF7F2",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Geist:wght@100;200;300;400;500;600&family=Inter:wght@300;400;500;600;700&family=Noto+Sans+Tamil:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
