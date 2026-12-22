import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { site } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Tvaram — Technology that connects the dots.",
    template: "%s | Tvaram",
  },
  description: site.description,
  applicationName: "Tvaram",
  category: "technology",
  authors: [{ name: "Sunil Kumar J" }],
  creator: "Sunil Kumar J",
  keywords: [
    "Tvaram",
    "email infrastructure",
    "email validation",
    "voice AI",
    "data intelligence",
    "financial technology",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Tvaram",
    title: "Tvaram — Technology that connects the dots.",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Tvaram — Technology that connects the dots.",
    description: site.description,
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f7f4",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>
        <SmoothScroll>
          <a href="#main" className="skipLink">
            Skip to main content
          </a>
          <Header />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
