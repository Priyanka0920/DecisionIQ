
import LandingNavbar from "@/components/landing/LandingNavbar";
import HeroSection from "@/components/landing/HeroSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import ProcessSection from "@/components/landing/ProcessSection";
import LandingFooter from "@/components/landing/LandingFooter";

export default function HomePage() {
  return (
    <main className="landing-page">
      <LandingNavbar />
      <HeroSection />
      <FeaturesSection />
      <ProcessSection />
      <LandingFooter />
    </main>
  );
}
