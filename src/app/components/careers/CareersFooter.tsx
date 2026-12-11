import { Footer } from "../shared/Footer";

interface CareersFooterProps {
  onNavigate?: (page: string) => void;
}

export function CareersFooter({ onNavigate }: CareersFooterProps) {
  return (
    <Footer
      showProducts={true}
      showSolutions={true}
      showSupport={true}
      themeVariant="light"
      onNavigate={onNavigate}
    />
  );
}
