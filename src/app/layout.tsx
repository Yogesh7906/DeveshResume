import type { Metadata, Viewport } from "next";
import { Instrument_Serif, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { CustomCursor } from "@/components/CustomCursor";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans-var",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif-var",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono-var",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Devesh Kumar Badhotiya — MBA Marketing & B.Pharm | Healthcare & Pharmaceutical Marketing",
  description:
    "Personal portfolio of Devesh Kumar Badhotiya, Pharmacy graduate (B.Pharm) and First-Year MBA Marketing candidate from Mathura, India. Pharmaceutical marketing, brand strategy, consumer insights, and industrial/clinical training.",
  keywords: [
    "Devesh Kumar Badhotiya",
    "MBA Marketing",
    "B.Pharm",
    "Pharmaceutical Marketing",
    "Healthcare Brand Management",
    "Product Management Trainee",
    "Mathura",
  ],
  authors: [{ name: "Devesh Kumar Badhotiya" }],
  openGraph: {
    title: "Devesh Kumar Badhotiya — MBA Marketing · Pharmacy Graduate",
    description:
      "Connecting Pharmaceutical Knowledge with Marketing Strategy, Consumer Insights and Business Growth.",
    type: "website",
    locale: "en_IN",
    siteName: "Devesh Kumar Badhotiya Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Devesh Kumar Badhotiya — MBA Marketing & Pharmacy Graduate",
    description:
      "Connecting Pharmaceutical Knowledge with Marketing Strategy, Consumer Insights and Business Growth.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0e0e0d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#f5f3ee] text-[#141413] antialiased selection:bg-[#1f5eff] selection:text-[#f5f3ee]">
        <SmoothScrollProvider>
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
