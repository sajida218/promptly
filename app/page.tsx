import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/landing/hero";
import { FeaturesSection } from "@/components/landing/features";
import { PricingSection } from "@/components/landing/pricing";
import { TestimonialsFAQ } from "@/components/landing/testimonials-faq";
import { CTASection } from "@/components/landing/cta";
import { AppLoader } from "@/components/ui/app-loader";

export default function HomePage() {
  return (
    <>
      <AppLoader />
      <div className="noise">
        <Navbar />
        <main>
          <Hero />
          <FeaturesSection />
          <PricingSection />
          <TestimonialsFAQ />
          <CTASection />
        </main>
        <Footer />
      </div>
    </>
  );
}
