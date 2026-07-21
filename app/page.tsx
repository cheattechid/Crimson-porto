import { crimsonAtelierDefaultContent } from "@/content/default-content";
import { CrimsonAtelierRenderer } from "@/components/crimson-atelier/renderer";

export default function HomePage() {
  return <CrimsonAtelierRenderer content={crimsonAtelierDefaultContent} />;
}
