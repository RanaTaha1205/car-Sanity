"use client"
import About from "@/components/layout/About";
import BlogSection from "@/components/layout/BlogSection";
import CTA from "@/components/layout/CTA";
import FAQSection from "@/components/layout/FAQSection";
import Hero from "@/components/layout/Hero";
import PromoBanner from "@/components/common/PromoBanner";
import Services from "@/components/layout/Services";
import Stats from "@/components/layout/Stats";
import Testimonial from "@/components/layout/Testimonial";
import VisualProof from "@/components/common/VisualProof";
import WhyChooseUs from "@/components/layout/WhyChooseUs";

export default function Home() {
  return (
    <>
      <main className="min-h-svh">
        <Hero />
        <About />
        <Services />
        <Stats />
        <WhyChooseUs />

        <VisualProof />

        <Testimonial />
        <FAQSection />
        <PromoBanner />

        <CTA />

        <BlogSection />
      </main>
    </>

  );
}
