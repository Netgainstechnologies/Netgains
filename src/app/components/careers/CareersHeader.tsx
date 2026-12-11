import { Header } from "../shared/Header";

interface CareersHeaderProps {
  onNavigate?: (page: string) => void;
}

export function CareersHeader({ onNavigate }: CareersHeaderProps) {
  return <Header activeService="Careers" onNavigate={onNavigate} />;
}
