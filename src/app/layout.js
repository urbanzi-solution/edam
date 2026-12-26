import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const SITE_URL = "https://www.edamdesignstudio.com";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Interior Designers in Trivandrum | Interior Decorator – EDAM",
    template: "%s | EDAM",
  },
  description:
    "Interior designers in Trivandrum for home interiors, renovation and decoration. See your home in 3D before work starts. Book a free consultation.",

  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },

  openGraph: {
    title: "Interior Designers in Trivandrum | Interior Decorator – EDAM",
    description:
      "Interior designers in Trivandrum for home interiors, renovation and decoration. See your home in 3D before work starts. Book a free consultation.",
    url: SITE_URL,
    siteName: "EDAM Design Studio",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "EDAM — Interior Designers and Interior Decorators in Trivandrum",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Interior Designers in Trivandrum | Interior Decorator – EDAM",
    description:
      "Interior designers in Trivandrum for home interiors, renovation and decoration. See your home in 3D before work starts.",
    images: ["/og-image.jpg"],
  },

  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${SITE_URL}/#organization`,
    name: "EDAM Design Studio",
    alternateName: "EDAM",
    description:
      "Interior designers and interior decorators in Trivandrum offering home interiors, decoration, 3D visualisation, renovation, MEP and construction coordination from first sketch to handover.",
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    image: `${SITE_URL}/og-image.jpg`,
    email: "edamdesignstudio.eds@gmail.com",
    telephone: "+91-89212-77670",
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Vattiyoorkkav Puliyarakkonam Rd, Puliyarakonam, Vilappil",
      addressLocality: "Thiruvananthapuram",
      addressRegion: "Kerala",
      postalCode: "695573",
      addressCountry: "IN",
    },
    areaServed: [
      "Thiruvananthapuram",
      "Trivandrum",
      "Pattom",
      "Kazhakuttom",
      "Technopark",
      "Kowdiar",
      "Vazhuthacaud",
      "Vattiyoorkavu",
      "Thiruvallam",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+91-89212-77670",
        contactType: "customer service",
        areaServed: "IN",
      },
      {
        "@type": "ContactPoint",
        telephone: "+91-91883-30605",
        contactType: "sales",
        areaServed: "IN",
      },
    ],
    sameAs: [
      "https://www.instagram.com/edam.designstudio?igsh=MTI5cGMwMTZud2Y2YQ==",
      "https://www.facebook.com/share/14ghUf41Qsw/?mibextid=wwXIfr",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "EDAM Design Studio",
    url: SITE_URL,
  };

  return (
    <html lang="en">
      <head>
        <meta
          name="google-site-verification"
          content="6Nd0tQEoZG-TidhASuLmi_lDfu-0_5P65ONtSEniSmo"
        />
      </head>
      <body className="bg-black">
        <Navbar />
        {children}
        <Footer />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
      </body>
    </html>
  );
}
