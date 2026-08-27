import Hero from "@/components/home/Hero";
import BentoDivisions from "@/components/home/BentoDivisions";
import ServicesSlider from "@/components/home/ServicesSlider";
import TherapiesSection from "@/components/home/TherapiesSection";
import CliniciansSlider from "@/components/home/CliniciansSlider";
import FindUsMap from "@/components/home/FindUsMap";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BentoDivisions />
      <ServicesSlider />
      <TherapiesSection />
      <CliniciansSlider />
      <FindUsMap />
    </>
  );
}
