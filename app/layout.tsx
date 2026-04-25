import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LiveTicker from "@/components/LiveTicker";

export const metadata: Metadata = {
  title: "ApexPredict — Elite Sports Prediction Intelligence",
  description:
    "Premium multi-sport prediction platform with deep analytics across past, current and future fixtures. Football, Basketball, Tennis, NFL.",
};

export const viewport: Viewport = {
  themeColor: "#05070d",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <LiveTicker />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
