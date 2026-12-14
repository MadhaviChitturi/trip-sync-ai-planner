import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import { ToastProvider } from "@/components/ui/Toast";
import { AuthProvider } from "@/components/auth/AuthProvider";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Travel Compass | AI Travel Intelligence Planner — Plan Less. Travel More.",
  description:
    "Your intelligent travel companion turning preferences into bespoke cinematic itineraries. Day-by-day timelines, verified Google Maps routing, and real-time budget tracking.",
  keywords: [
    "travel planner",
    "AI travel itinerary",
    "luxury travel",
    "trip intelligence",
    "travel compass",
    "automated itinerary",
    "travel tech",
  ],
  authors: [{ name: "Travel Compass Team" }],
  openGraph: {
    title: "Travel Compass — Plan Less. Travel More.",
    description:
      "Your intelligent travel companion turning preferences into personalized journeys.",
    type: "website",
    locale: "en_US",
    siteName: "Travel Compass",
  },
  twitter: {
    card: "summary_large_image",
    title: "Travel Compass — Plan Less. Travel More.",
    description:
      "Your intelligent travel companion turning preferences into personalized journeys.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#050814",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#F8FAFC] text-slate-900 antialiased selection:bg-sky-400/25 selection:text-slate-900">
        <AuthProvider>
          <ToastProvider>{children}</ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
