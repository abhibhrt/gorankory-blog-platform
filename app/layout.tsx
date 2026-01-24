import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import AuthHydrator from "@/lib/AuthHydrator";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "GoRankory | SEO Article Engine",
    template: "%s | GoRankory",
  },
  description:
    "Professional high-speed SEO article management with automated 90-day lifecycle.",
  icons: {
    icon: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-[#050505] text-white antialiased selection:bg-blue-500/30`}>
        <AuthHydrator />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}