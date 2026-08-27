import type { Metadata } from "next";
import PageHero from "@/components/common/PageHero";
import VideoGrid from "@/components/videos/VideoGrid";
import FindUsMap from "@/components/home/FindUsMap";

export const metadata: Metadata = {
  title: "Videos & Reels - Therapy Insights & Parent Tips",
  description: "Watch expert developmental tips, therapy session demonstrations, sensory exercises, and center walkthroughs by CUBBE clinicians."
};

export default function VideosPage() {
  return (
    <>
      <PageHero
        badge="Video Library & Instagram Reels"
        title="Clinical Videos & Insights"
        subtitle="Watch actionable guidance from our clinical team, home sensory activities, therapy walkthroughs, and practical mental health tips."
        breadcrumbs={[{ label: "Videos / Reels" }]}
      />

      <section className="pb-20 px-gutter max-w-container-max mx-auto">
        <VideoGrid />
      </section>

      <FindUsMap />
    </>
  );
}
