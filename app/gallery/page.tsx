import type { Metadata } from "next";
import PageHero from "@/components/common/PageHero";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import FindUsMap from "@/components/home/FindUsMap";

export const metadata: Metadata = {
  title: "Clinic Facility & Sensory Environment Gallery",
  description: "Take a visual tour inside CUBBE's state-of-the-art multi-sensory gym, speech therapy suites, consultation rooms, and child-friendly play areas."
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        badge="Center Tour"
        title="Inside CUBBE"
        subtitle="Explore our therapeutic spaces designed to provide a serene, sensory-optimized, and empowering environment for families and individuals."
        breadcrumbs={[{ label: "Gallery" }]}
      />

      <section className="pb-20 px-gutter max-w-container-max mx-auto">
        <GalleryGrid />
      </section>

      <FindUsMap />
    </>
  );
}
