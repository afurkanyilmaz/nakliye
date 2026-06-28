import Hero from "@/components/home/Hero";
import StatsBar from "@/components/home/StatsBar";
import ServicesGrid from "@/components/home/ServicesGrid";
import ProcessSteps from "@/components/home/ProcessSteps";
import PriceEstimatorWidget from "@/components/home/PriceEstimatorWidget";
import WhyUs from "@/components/home/WhyUs";
import RegionCoverage from "@/components/home/RegionCoverage";
import Testimonials from "@/components/home/Testimonials";
import CertificationsStrip from "@/components/home/CertificationsStrip";
import BlogTeaser from "@/components/home/BlogTeaser";
import FinalCTA from "@/components/home/FinalCTA";

export default function Home() {
  return (
    <main className="pb-16 lg:pb-0">
      <Hero />
      <StatsBar />
      <ServicesGrid />
      <ProcessSteps />
      <PriceEstimatorWidget />
      <WhyUs />
      <RegionCoverage />
      <Testimonials />
      <CertificationsStrip />
      <BlogTeaser />
      <FinalCTA />
    </main>
  );
}
