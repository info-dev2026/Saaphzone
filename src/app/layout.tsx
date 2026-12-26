import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WelcomeSplash from "@/components/WelcomeSplash";
import EnquiryPopup from "@/components/EnquiryPopup";

export const metadata: Metadata = {
  title: {
    default: "Saaphzone Technologies — Clean Air & Energy Solutions",
    template: "%s | Saaphzone Technologies",
  },
  description:
    "Saaphzone Technologies delivers advanced environmental solutions — from air pollution control to BESS and renewable energy, engineered for India's industrial scale.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <WelcomeSplash />
        <Navbar />
        {children}
        <Footer />
        <EnquiryPopup />
      </body>
    </html>
  );
}