import Footer from "@/components/modules/Footer/Footer";
import AboutSection from "@/components/templates/HomePage/AboutSection/AboutSection";
import HeroSlider from "@/components/templates/HomePage/HeroSlider/HeroSlider";
import MenuSection from "@/components/templates/HomePage/MenuSection/MenuSection";
import OffSection from "@/components/templates/HomePage/OffSection/OffSection";
import ReservationSection from "@/components/templates/HomePage/ReservationSection/ReservationSection";
import ServicesSection from "@/components/templates/HomePage/ServicesSection/ServicesSection";
import TestimonialSection from "@/components/templates/HomePage/TestimonailSection/TestimonialSection";

function HomePage() {
  return (
    <>
      <HeroSlider />
      <AboutSection />
      <ServicesSection />
      <OffSection />
      <MenuSection />
      <ReservationSection />
      <TestimonialSection />
      <Footer />
    </>
  );
}

export default HomePage;
