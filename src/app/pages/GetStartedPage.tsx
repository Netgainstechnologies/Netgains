import { useState } from 'react';
import { SignInHeader } from '../components/signin/SignInHeader';
import { SelectionScreen } from '../components/signin/SelectionScreen';
import { SignInScreen } from '../components/signin/SignInScreen';
import { RegistrationScreen, RegistrationData } from '../components/signin/RegistrationScreen';
import { Header } from '../components/shared/Header';
import { Footer } from '../components/shared/Footer';

interface GetStartedPageProps {
  onNavigate?: (page: string) => void;
}

type ScreenState = 'selection' | 'signin' | 'register';

export function GetStartedPage({ onNavigate }: GetStartedPageProps) {
  const [currentScreen, setCurrentScreen] = useState<ScreenState>('selection');

  // Navigation handlers
  const handleBack = () => {
    if (currentScreen === 'signin' || currentScreen === 'register') {
      setCurrentScreen('selection');
    } else {
      onNavigate?.('home');
    }
  };

  const handleContactTeam = () => {
    onNavigate?.('contact');
  };

  const handleSignInPortal = () => {
    setCurrentScreen('signin');
  };

  const handleRegisterPartner = () => {
    setCurrentScreen('register');
  };

  const handleViewPartnerProgram = () => {
    onNavigate?.('resellerpartner');
  };

  const handleSignIn = (email: string, password: string) => {
    // In a real application, this would authenticate and redirect
    console.log('Signed in with:', email, password);
    
    // Set authentication token in localStorage
    localStorage.setItem('netgains_auth_token', 'demo_auth_token_' + Date.now());
    
    // Navigate to reseller partner page
    onNavigate?.('resellerpartner');
  };

  const handleApplyPartnership = () => {
    setCurrentScreen('register');
  };

  const handleForgotPassword = () => {
    alert('Demo: In production, this would open a password reset flow.');
  };

  const handleRegister = (data: RegistrationData) => {
    // In a real application, this would send data to the backend
    console.log('Registration data:', data);
    
    // Auto-authenticate after successful registration
    // Set authentication token in localStorage
    localStorage.setItem('netgains_auth_token', 'demo_auth_token_' + Date.now());
    localStorage.setItem('netgains_user_email', data.email);
    localStorage.setItem('netgains_user_name', data.contactName);
    localStorage.setItem('netgains_company_name', data.companyName);
    
    // Navigate directly to reseller partner page
    onNavigate?.('resellerpartner');
  };

  const handleBackToSignIn = () => {
    setCurrentScreen('signin');
  };

  // Dynamic header content based on current screen
  const getHeaderProps = () => {
    switch (currentScreen) {
      case 'selection':
        return {
          backText: 'Back to Website',
          pageTitle: 'Get Started'
        };
      case 'signin':
        return {
          backText: 'Back to Selection',
          pageTitle: 'Partner Portal Sign In'
        };
      case 'register':
        return {
          backText: 'Back to Selection',
          pageTitle: 'Partner Registration'
        };
      default:
        return {
          backText: 'Back',
          pageTitle: 'Get Started'
        };
    }
  };

  const headerProps = getHeaderProps();

  return (
    <div className="min-h-screen bg-white">
      <Header onNavigate={onNavigate} activeService="" />

      <div className="sticky top-0 z-[30] h-[60px] sm:h-[72px] [&>header]:!absolute [&>header]:!top-0 [&>header]:!left-0 [&>header]:!right-0">
        <SignInHeader
          onBack={handleBack}
          backText={headerProps.backText}
          pageTitle={headerProps.pageTitle}
        />
      </div>

      <main className="-mt-[60px] sm:-mt-[72px]">
        {currentScreen === 'selection' && (
          <SelectionScreen
            onContactTeam={handleContactTeam}
            onSignInPortal={handleSignInPortal}
            onRegisterPartner={handleRegisterPartner}
            onViewPartnerProgram={handleViewPartnerProgram}
          />
        )}

        {currentScreen === 'signin' && (
          <SignInScreen
            onSignIn={handleSignIn}
            onApplyPartnership={handleApplyPartnership}
            onForgotPassword={handleForgotPassword}
          />
        )}

        {currentScreen === 'register' && (
          <RegistrationScreen
            onRegister={handleRegister}
            onBackToSignIn={handleBackToSignIn}
          />
        )}
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
