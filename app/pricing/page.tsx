import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { PricingSection } from "@/components/landing/pricing";
import { TestimonialsFAQ } from "@/components/landing/testimonials-faq";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Simple, honest pricing. Start free. Upgrade when you're ready.",
};

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#09090b]">
      <Navbar />
      <div className="pt-20">
        <PricingSection />
        <TestimonialsFAQ />
      </div>
      <Footer />
    </div>
  );
}
