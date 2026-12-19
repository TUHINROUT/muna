import HeroSlider from "@/components/home/HeroSlider";
import StatsStrip from "@/components/home/StatsStrip";
import TrustStrip from "@/components/home/TrustStrip";
import ServicesGrid from "@/components/home/ServicesGrid";
import AboutIntro from "@/components/home/AboutIntro";
import SolutionsHub from "@/components/home/SolutionsHub";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import IndustriesGrid from "@/components/home/IndustriesGrid";
import WhyChoose from "@/components/home/WhyChoose";
import ProcessSteps from "@/components/home/ProcessSteps";
import TechMarquee from "@/components/home/TechMarquee";
import SelectedWork from "@/components/home/SelectedWork";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import Coverage from "@/components/home/Coverage";
import RoadmapSection from "@/components/home/RoadmapSection";
import InsightsSection from "@/components/home/InsightsSection";
import FaqSection from "@/components/home/FaqSection";
import EnquirySection from "@/components/home/EnquirySection";
import CtaBanner from "@/components/ui/CtaBanner";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <StatsStrip />
      <TrustStrip />
      <ServicesGrid />
      <AboutIntro />
      <SolutionsHub />
      <FeaturedProducts />
      <IndustriesGrid />
      <WhyChoose />
      <ProcessSteps />
      <TechMarquee />
      <SelectedWork />
      <TestimonialsSection />
      <Coverage />
      <RoadmapSection />
      <InsightsSection />
      <FaqSection />
      <EnquirySection />
      <CtaBanner />
    </>
  );
}
