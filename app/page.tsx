import { LandingPage } from "@/components/landing/LandingPage";
import { LandingThemeWrapper } from "@/components/LandingThemeWrapper";

export const dynamic = "force-dynamic";

export default async function Home() {
  return (
    <LandingThemeWrapper>
      <LandingPage />
    </LandingThemeWrapper>
  );
}
