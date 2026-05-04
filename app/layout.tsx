import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { LightboxProvider } from "@/components/LightboxContext";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"
  ),
  title: "Sharon S Kong — UX & Product Designer",
  description:
    "Portfolio of Sharon, a UX and product designer specializing in systems, strategy, and people.",
  icons: {
    icon: "/images/sskportfolio-favicon.png",
  },
  openGraph: {
    title: "Sharon S Kong — UX & Product Designer",
    description:
      "Portfolio of Sharon, a UX and product designer specializing in systems, strategy, and people.",
    url: "/",
    siteName: "Sharon S Kong",
    images: [{ url: "/images/og-img.png", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sharon S Kong — UX & Product Designer",
    description:
      "Portfolio of Sharon, a UX and product designer specializing in systems, strategy, and people.",
    images: ["/images/og-img.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={dmSans.variable}>
      <body>
        <LightboxProvider>{children}</LightboxProvider>
      </body>
    </html>
  );
}
