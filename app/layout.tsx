import type { Metadata } from "next";
import { Playfair_Display, Manrope, Great_Vibes } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";
import { getCmsData } from "@/lib/store";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  variable: "--font-script",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://beautytrendzunisexsalon.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "BEAUTY TRENDZ | Luxury Unisex Salon & Grooming in Bengaluru",
    template: "%s | BEAUTY TRENDZ Bengaluru",
  },
  description:
    "Discover Beauty Trendz Unisex Salon across Byadarahalli, Sunkadakatte, Kadabagere, and Annapoorneshwari Nagar in Bengaluru. Hair styling, men's grooming, facials, keratin treatments & Privilege Club.",
  keywords: [
    "Beauty Trendz",
    "Unisex Salon Bengaluru",
    "Byadarahalli Salon",
    "Sunkadakatte Salon",
    "Kadabagere Salon",
    "Annapoorneshwari Nagar Salon",
    "Hair Styling Bengaluru",
    "Keratin Treatment Bengaluru",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "BEAUTY TRENDZ",
    title: "BEAUTY TRENDZ | Luxury Unisex Salon & Grooming in Bengaluru",
    description:
      "LOOK GOOD. FEEL BEAUTIFUL. BE TRENDZ. Multi-branch unisex salon & grooming in Bengaluru.",
    images: [
      {
        url: "/images/hero-salon.jpg",
        width: 1200,
        height: 675,
        alt: "Beauty Trendz Unisex Salon Bengaluru",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cms = await getCmsData();
  const operationalBranches = cms.branches.filter(
    (b) => b.status === "operational"
  );

  // Accurate LocalBusiness / BeautySalon JSON-LD using only verified business info
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: cms.brand.brandName,
    description: cms.brand.aboutIntro,
    url: siteUrl,
    areaServed: {
      "@type": "City",
      name: "Bengaluru",
    },
    department: operationalBranches.map((branch) => ({
      "@type": "BeautySalon",
      name: `${cms.brand.brandName} - ${branch.name}`,
      telephone: `+91${branch.phone.replace(/\D/g, "")}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: branch.landmark,
        addressLocality: branch.name,
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
    })),
  };

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${manrope.variable} ${greatVibes.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#090909] text-[#F7F1E8]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <MotionProvider>
          <Navbar kannadaEnabled={cms.brand.kannadaEnabled} />
          <main className="flex-1">{children}</main>
          <Footer brand={cms.brand} branches={cms.branches} />
          <WhatsAppWidget branches={cms.branches} />
        </MotionProvider>
      </body>
    </html>
  );
}
