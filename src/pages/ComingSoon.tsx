import { useParams } from "react-router-dom";
import { ComingSoon } from "@/components/site/coming-soon";
import { usePageMeta } from "@/hooks/usePageMeta";
import { findComingSoon } from "@/lib/navigation";
import NotFound from "./NotFound";

export default function ComingSoonPage() {
  const { slug = "" } = useParams();
  const item = findComingSoon(slug);

  usePageMeta({
    title: item
      ? `${item.label} — A Breakthrough Historical Journey`
      : "Not found — A Breakthrough Historical Journey",
  });

  if (!item) return <NotFound />;
  return <ComingSoon title={item.label} />;
}
