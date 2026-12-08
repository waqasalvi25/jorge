import { HomeExperience } from "@/components/home/home-experience";
import { usePageMeta } from "@/hooks/usePageMeta";

const title = "A Breakthrough Historical Journey — Satellites and the Understanding of our Planet";
const description =
  "An immersive 3D storytelling experience on how decades of Earth observing satellites transformed our understanding of the oceans, atmosphere, land and changing climate.";

export default function Home() {
  usePageMeta({ title, description });
  return <HomeExperience />;
}
