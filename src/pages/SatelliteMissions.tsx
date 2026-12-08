import { MissionsExperience } from "@/components/missions/missions-experience";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function SatelliteMissions() {
  usePageMeta({
    title: "Satellite Missions — A Breakthrough Historical Journey",
    description:
      "Altimetry, Landsat, scatterometry, ocean color, sea surface temperature, salinity, AIRS, GRACE, ICESat, SAR, SWOT and PACE — how each observes Earth.",
  });
  return <MissionsExperience />;
}
