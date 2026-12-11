import { CareersHeader } from "./CareersHeader";
import { CareersHero } from "./CareersHero";
import { Benefits } from "./Benefits";
import { Expectations } from "./Expectations";
import { Contributors } from "./Contributors";
import { MessageToJoinees } from "./MessageToJoinees";
import { CareersCTA } from "./CareersCTA";
import { CareersFooter } from "./CareersFooter";

interface CareersPageProps {
  onNavigate?: (page: string) => void;
}

export function CareersPage({ onNavigate }: CareersPageProps) {
  return (
    <div className="min-h-screen bg-white">
      <CareersHeader onNavigate={onNavigate} />
      <CareersHero />
      <Benefits />
      <Expectations />
      <Contributors />
      <MessageToJoinees />
      <CareersCTA />
      <CareersFooter onNavigate={onNavigate} />
    </div>
  );
}
