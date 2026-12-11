import { Header } from '../components/shared/Header';
import { Footer } from '../components/shared/Footer';
import { Breadcrumb } from '../components/shared/Breadcrumb';
import { MobileScrollWrapper } from '../components/shared/MobileScrollWrapper';
import { SEOHead } from '../components/shared/SEOHead';
import { OfficeConnectHero } from '../components/officeconnect/Hero';
import { OfficeConnectStats } from '../components/officeconnect/Stats';
import { OfficeConnectProblem } from '../components/officeconnect/problem';
import { OfficeConnectFeatures } from '../components/officeconnect/Features';
import { BusinessMailSection } from '../components/officeconnect/BusinessMailSection';
import { OfficeDriveSection } from '../components/officeconnect/OfficeDriveSection';
import { WorkHubSection } from '../components/officeconnect/WorkHubSection';
import { MeetingsSection } from '../components/officeconnect/MeetingsSection';
import { IdentitySecuritySection } from '../components/officeconnect/IdentitySecuritySection';
import { OfficeConnectIntegrations } from '../components/officeconnect/Migration';
import { ResellersPartnersSection } from '../components/officeconnect/ResellersPartnersSection';
import { Pricing } from '../components/officeconnect/Pricing';
import { OfficeConnectComparison } from '../components/officeconnect/Comparison';
import { OfficeConnectTestimonials } from '../components/officeconnect/Testimonials';
import { OfficeConnectCTA } from '../components/officeconnect/FinalCTA';
import '@/styles/officeconnect-mobile-fix.css';

interface OfficeConnectPageProps {
  onNavigate?: (page: string) => void;
}

export function OfficeConnectPage({ onNavigate }: OfficeConnectPageProps) {
  return (
    <>
      <SEOHead 
        title="OfficeConnect - Enterprise Email & Collaboration Platform | NetGains"
        description="OfficeConnect delivers enterprise-grade email, team chat, video conferencing, and collaboration tools in one unified platform. Start your free 30-day trial today. No credit card required."
        keywords="office connect, business email hosting, enterprise collaboration platform, team communication software, video conferencing, business chat, email collaboration, unified communications, microsoft 365 alternative, google workspace alternative, business productivity suite, enterprise email solution, cloud collaboration tools"
        canonicalUrl="https://www.netgainstechnologies.com/service/officeconnect"
        ogType="website"
        ogImage="https://www.netgainstechnologies.com/og-officeconnect.png"
        robots="index, follow"
      />
      
      <MobileScrollWrapper
        header={
          <Header 
            activeService="OfficeConnect"
            onNavigate={onNavigate}
          />
        }
      >
        <div className="min-h-screen bg-white overflow-x-hidden max-w-full officeconnect-page">
          {/* Breadcrumb Navigation */}
          <Breadcrumb 
            items={[
              { label: "Services" },
              { label: "OfficeConnect" }
            ]}
            onNavigate={onNavigate}
          />

          {/* Main Content with semantic HTML */}
          <main role="main" aria-label="OfficeConnect Enterprise Collaboration Platform">
            {/* OfficeConnect / Hero - No top spacing */}
            <div className="mt-0 pt-0 max-w-full">
              <OfficeConnectHero onNavigate={onNavigate} />
            </div>
            
            {/* OfficeConnect / Stats */}
            <section aria-label="OfficeConnect Statistics and Metrics">
              <OfficeConnectStats />
            </section>
            
            {/* OfficeConnect / Problem */}
            <section aria-label="Business Communication Challenges">
              <OfficeConnectProblem />
            </section>
            
            {/* OfficeConnect / Features */}
            <section aria-label="OfficeConnect Features and Capabilities">
              <OfficeConnectFeatures />
            </section>

            {/* OfficeConnect / Business Mail */}
            <section aria-label="OfficeConnect Business Mail Features">
              <BusinessMailSection />
            </section>

            {/* OfficeConnect / OfficeDrive */}
            <section aria-label="OfficeConnect File Storage and Sharing">
              <OfficeDriveSection />
            </section>

            {/* OfficeConnect / WorkHub */}
            <section aria-label="OfficeConnect Task and Project Management">
              <WorkHubSection />
            </section>
            
            {/* OfficeConnect / Meetings */}
            <section aria-label="OfficeConnect Meetings and Video Conferencing">
              <MeetingsSection />
            </section>

            {/* OfficeConnect / Identity & Security */}
            <section aria-label="OfficeConnect Identity and Security">
              <IdentitySecuritySection />
            </section>

            {/* OfficeConnect / Migration */}
            <section aria-label="Migration and Integration Options">
              <OfficeConnectIntegrations onNavigate={onNavigate} />
            </section>

            {/* OfficeConnect / Resellers & Partners */}
            <section aria-label="OfficeConnect for Resellers and Hosting Partners">
              <ResellersPartnersSection onNavigate={onNavigate} />
            </section>
            
            {/* OfficeConnect / Pricing */}
            <section aria-label="OfficeConnect Pricing Plans">
              <Pricing onNavigate={onNavigate} />
            </section>
            
            {/* OfficeConnect / Comparison */}
            <section aria-label="Compare OfficeConnect with Competitors">
              <OfficeConnectComparison />
            </section>
            
            {/* OfficeConnect / Testimonials */}
            <section aria-label="Customer Reviews and Testimonials">
              <OfficeConnectTestimonials />
            </section>
            
            {/* OfficeConnect / Final CTA */}
            <section aria-label="Get Started with OfficeConnect">
              <OfficeConnectCTA onNavigate={onNavigate} />
            </section>
          </main>
          
          {/* Global Footer */}
          <Footer onNavigate={onNavigate} />
        </div>
      </MobileScrollWrapper>
    </>
  );
}
