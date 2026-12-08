import { JourneyExperience } from "@/components/journey/journey-experience";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function HistoricalJourney() {
  usePageMeta({
    title: "Historical Journey — A Breakthrough Historical Journey",
    description:
      "From astronaut photographs and TIROS to Seasat, TOPEX/Poseidon, Mission to Planet Earth and the Earth Observing System.",
  });
  return <JourneyExperience />;
}
