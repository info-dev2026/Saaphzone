import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import AdVideoBlock from "@/components/home/AdVideoBlock";
import Services from "@/components/home/Services";
import AboutPreview from "@/components/home/AboutPreview";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Projects from "@/components/home/Projects";
import CTABanner from "@/components/home/CTABanner";

export const metadata: Metadata = {
  title: "Saaphzone Technologies — Clean Air & Energy Solutions",
  description:
    "Saaphzone Technologies delivers advanced environmental solutions — from air pollution control to BESS and renewable energy, engineered for India's industrial scale.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <AdVideoBlock />
      <Services />
      <AboutPreview />
      <WhyChooseUs />
      <Projects />
      <CTABanner />
    </>
  );
}