import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import FeatureStrip from "@/components/home/FeatureStrip";
import FeaturedApartments from "@/components/home/FeaturedApartments";
import CommunityManagement from "@/components/home/CommunityManagement";
import NearbyServices from "@/components/home/NearbyServices";
import HowItWorks from "@/components/home/HowItWorks";
import Testimonials from "@/components/home/Testimonials";
import Footer from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#FBF8F1]">
      <Navbar />

      <Hero />

      <FeatureStrip />

      <FeaturedApartments />
      <CommunityManagement />
      <NearbyServices />
      <HowItWorks />
      <Testimonials />
      <Footer />
    </main>
  );
}
