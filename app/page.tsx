import { Generator } from "@/components/generator";
import { HomeGuide } from "@/components/home-guide";
import { SiteFrame } from "@/components/site-frame";

export default function Home() {
  return (
    <SiteFrame related>
      <Generator />
      <HomeGuide />
    </SiteFrame>
  );
}
