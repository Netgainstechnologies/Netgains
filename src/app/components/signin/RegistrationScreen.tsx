import { useState } from 'react';
import { 
  UserPlus, 
  Mail, 
  Lock, 
  Building2, 
  Phone, 
  User, 
  Globe,
  AlertCircle,
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import { BrandBlock } from './BrandBlock';
import { SignInInput } from './SignInInput';
import { SignInButton } from './SignInButton';

interface RegistrationScreenProps {
  onRegister: (data: RegistrationData) => void;
  onBackToSignIn: () => void;
}

export interface RegistrationData {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  website: string;
  password: string;
  confirmPassword: string;
  country: string;
  partnerType: string;
  agreeToTerms: boolean;
}

export function RegistrationScreen({ 
  onRegister,
  onBackToSignIn
}: RegistrationScreenProps) {
  const [formData, setFormData] = useState<RegistrationData>({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    website: '',
    password: '',
    confirmPassword: '',
    country: '',
    partnerType: '',
    agreeToTerms: false
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof RegistrationData, string>>>({});
  const [showSuccess, setShowSuccess] = useState(false);

  const validateStep1 = (): boolean => {
    const newErrors: Partial<Record<keyof RegistrationData, string>> = {};

    if (!formData.companyName.trim()) {
      newErrors.companyName = 'Company name is required';
    }

    if (!formData.contactName.trim()) {
      newErrors.contactName = 'Contact name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    if (!formData.country) {
      newErrors.country = 'Country is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = (): boolean => {
    const newErrors: Partial<Record<keyof RegistrationData, string>> = {};

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep1()) {
      setCurrentStep(2);
    }
  };

  const handleBack = () => {
    setCurrentStep(1);
    setErrors({});
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateStep2()) {
      return;
    }

    setIsLoading(true);
    setErrors({});

    try {
      const { projectId, publicAnonKey } = await import('/utils/supabase/info');
      
      // Map country to region for backend
      const regionMapping: Record<string, string> = {
        'US': 'North America',
        'CA': 'North America',
        'UK': 'Europe',
        'DE': 'Europe',
        'FR': 'Europe',
        'IN': 'Asia Pacific',
        'SG': 'Asia Pacific',
        'AU': 'Asia Pacific',
        'other': 'Other'
      };

      const region = regionMapping[formData.country] || formData.country;
      
      // Prepare data for backend API
      const requestData = {
        companyName: formData.companyName,
        contactName: formData.contactName,
        email: formData.email,
        phone: formData.phone,
        website: formData.website || '',
        partnerType: formData.partnerType || 'Reseller', // Default to Reseller if not specified
        region: region
      };

      console.log('Submitting partner registration:', requestData);

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-db37aaf0/partner-applications`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(requestData)
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to submit registration');
      }

      console.log('Registration successful:', result);

      // Show success screen
      setIsLoading(false);
      setShowSuccess(true);
      
      // Wait 2 seconds, then call onRegister callback
      setTimeout(() => {
        onRegister(formData);
      }, 2000);
      
    } catch (error) {
      console.error('Error submitting registration:', error);
      setIsLoading(false);
      setErrors({
        email: error instanceof Error ? error.message : 'Failed to submit registration. Please try again.'
      });
    }
  };

  const updateField = (field: keyof RegistrationData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const benefits = [
    'Access exclusive partner pricing and margins',
    'Dedicated partner support team',
    'Marketing materials and co-branding opportunities',
    'Technical training and certification programs',
    'Real-time dashboard for client management',
    'Monthly commission payouts'
  ];

  if (showSuccess) {
    return (
      <div className="pt-[60px] sm:pt-[72px] pb-12 bg-gradient-to-br from-green-50 via-white to-green-50 relative overflow-hidden flex items-center justify-center px-4">
        {/* Decorative blurred blobs - hide on mobile */}
        <div className="hidden md:block absolute top-20 left-10 w-96 h-96 bg-green-200 rounded-full blur-3xl opacity-20" />
        <div className="hidden md:block absolute bottom-20 right-10 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-20" />
        
        <div className="relative max-w-2xl mx-auto py-8 sm:py-12 text-center">
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-xl p-6 sm:p-8 md:p-12 border border-gray-100">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <CheckCircle className="w-8 h-8 sm:w-10 sm:h-10 text-green-600" />
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
              Registration Successful!
            </h2>
            
            <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 px-2">
              Thank you for applying to become a NetGains partner. We've received your application and our team will review it within 24-48 hours.
            </p>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 sm:p-6 mb-6 sm:mb-8 text-left">
              <p className="text-sm text-gray-700">
                <strong className="text-gray-900">What's next?</strong><br />
                You'll receive a confirmation email at <strong className="break-all">{formData.email}</strong> with further instructions. Our partnership team will reach out to schedule an onboarding call.
              </p>
            </div>

            <SignInButton
              variant="primary"
              onClick={onBackToSignIn}
            >
              Back to Sign In
            </SignInButton>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 relative overflow-hidden">
      {/* Decorative blurred blobs */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-20" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-200 rounded-full blur-3xl opacity-20" />
      
      {/* Content - starts immediately below fixed header */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-[88px] pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column - Benefits (Desktop Only) */}
          <div className="hidden lg:block">
            <div className="mb-4">
              <BrandBlock />
            </div>
            
            <h2 className="text-4xl font-bold text-gray-900 mb-3">
              Become a Partner
            </h2>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Join our growing network of trusted partners and unlock exclusive benefits, competitive margins, and dedicated support to grow your business.
            </p>

            {/* Benefits List */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
                Partner Benefits
              </h3>
              {benefits.map((benefit, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-3"
                >
                  <div className="w-5 h-5 bg-green-50 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="w-3.5 h-3.5 text-green-600" />
                  </div>
                  <p className="text-gray-700">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>

            {/* Support CTA */}
            <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-6">
              <h4 className="font-semibold text-gray-900 mb-2">
                Questions about partnership?
              </h4>
              <p className="text-sm text-gray-600 mb-4">
                Our team is here to help you get started.
              </p>
              <button
                onClick={onBackToSignIn}
                className="text-sm text-[#0060b4] hover:underline font-medium"
              >
                Contact our partnership team →
              </button>
            </div>
          </div>

          {/* Right Column - Registration Form */}
          <div className="flex items-start justify-center lg:justify-end">
            <div className="w-full max-w-[500px] bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              
              {/* Step Indicator */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                    Step {currentStep} of 2
                  </span>
                  <span className="text-xs text-gray-400">
                    {currentStep === 1 ? 'Company & Contact' : 'Security & Agreement'}
                  </span>
                </div>
                {/* Progress Bar */}
                <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#0060b4] transition-all duration-500 ease-out"
                    style={{ width: currentStep === 1 ? '50%' : '100%' }}
                  />
                </div>
              </div>

              {/* Card Header */}
              <div className="text-center mb-6">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <UserPlus className="w-6 h-6 text-[#0060b4]" />
                </div>
                
                <h2 className="text-xl font-bold text-gray-900 mb-1">
                  Partner Registration
                </h2>
                
                <p className="text-sm text-gray-500">
                  {currentStep === 1 
                    ? 'Tell us about your company and yourself' 
                    : 'Secure your account and complete registration'}
                </p>
              </div>

              {/* Step 1: Company & Contact Information */}
              {currentStep === 1 && (
                <form onSubmit={handleContinue} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Company Name <span className="text-red-500">*</span>
                    </label>
                    <SignInInput
                      type="text"
                      placeholder="Your Company Ltd."
                      icon={Building2}
                      value={formData.companyName}
                      onChange={(value) => updateField('companyName', value)}
                      disabled={isLoading}
                      error={errors.companyName}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Website (Optional)
                    </label>
                    <SignInInput
                      type="url"
                      placeholder="https://www.yourcompany.com"
                      icon={Globe}
                      value={formData.website}
                      onChange={(value) => updateField('website', value)}
                      disabled={isLoading}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Country <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        value={formData.country}
                        onChange={(e) => updateField('country', e.target.value)}
                        disabled={isLoading}
                        className={`w-full px-4 py-2.5 pl-11 pr-4 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                          errors.country 
                            ? 'border-red-300 focus:ring-red-500' 
                            : 'border-gray-300'
                        } ${isLoading ? 'bg-gray-50 cursor-not-allowed' : 'bg-white'}`}
                      >
                        <option value="">Select a country</option>
                        <option value="US">United States</option>
                        <option value="UK">United Kingdom</option>
                        <option value="CA">Canada</option>
                        <option value="AU">Australia</option>
                        <option value="DE">Germany</option>
                        <option value="FR">France</option>
                        <option value="IN">India</option>
                        <option value="SG">Singapore</option>
                        <option value="other">Other</option>
                      </select>
                      <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                    </div>
                    {errors.country && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.country}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <SignInInput
                      type="text"
                      placeholder="John Smith"
                      icon={User}
                      value={formData.contactName}
                      onChange={(value) => updateField('contactName', value)}
                      disabled={isLoading}
                      error={errors.contactName}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Business Email <span className="text-red-500">*</span>
                    </label>
                    <SignInInput
                      type="email"
                      placeholder="john@company.com"
                      icon={Mail}
                      value={formData.email}
                      onChange={(value) => updateField('email', value)}
                      disabled={isLoading}
                      error={errors.email}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <SignInInput
                      type="tel"
                      placeholder="+1 (555) 123-4567"
                      icon={Phone}
                      value={formData.phone}
                      onChange={(value) => updateField('phone', value)}
                      disabled={isLoading}
                      error={errors.phone}
                    />
                  </div>

                  {/* Continue Button */}
                  <div className="pt-2">
                    <SignInButton
                      variant="primary"
                      fullWidth
                      disabled={isLoading}
                    >
                      <span className="flex items-center justify-center gap-2">
                        Continue
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </SignInButton>
                  </div>
                </form>
              )}

              {/* Step 2: Account Security & Agreement */}
              {currentStep === 2 && (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Password <span className="text-red-500">*</span>
                    </label>
                    <SignInInput
                      type="password"
                      placeholder="Minimum 8 characters"
                      icon={Lock}
                      value={formData.password}
                      onChange={(value) => updateField('password', value)}
                      disabled={isLoading}
                      error={errors.password}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Confirm Password <span className="text-red-500">*</span>
                    </label>
                    <SignInInput
                      type="password"
                      placeholder="Re-enter your password"
                      icon={Lock}
                      value={formData.confirmPassword}
                      onChange={(value) => updateField('confirmPassword', value)}
                      disabled={isLoading}
                      error={errors.confirmPassword}
                    />
                  </div>

                  {/* Terms and Conditions */}
                  <div className="pt-2">
                    <label className="flex items-start gap-2.5 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={formData.agreeToTerms}
                        onChange={(e) => updateField('agreeToTerms', e.target.checked)}
                        disabled={isLoading}
                        className="w-4 h-4 mt-0.5 rounded border-gray-300 text-[#0060b4] focus:ring-blue-500"
                      />
                      <span className="text-xs text-gray-600 leading-relaxed">
                        I agree to the{' '}
                        <a href="#" className="text-[#0060b4] hover:underline">
                          Terms and Conditions
                        </a>{' '}
                        and{' '}
                        <a href="#" className="text-[#0060b4] hover:underline">
                          Partner Agreement
                        </a>
                        <span className="text-red-500"> *</span>
                      </span>
                    </label>
                    {errors.agreeToTerms && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.agreeToTerms}
                      </p>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-2 space-y-2">
                    <SignInButton
                      variant="primary"
                      fullWidth
                      disabled={isLoading}
                      loading={isLoading}
                    >
                      {isLoading ? 'Submitting Application...' : (
                        <span className="flex items-center justify-center gap-2">
                          Submit Application
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      )}
                    </SignInButton>

                    <SignInButton
                      variant="outline"
                      fullWidth
                      onClick={handleBack}
                      disabled={isLoading}
                      type="button"
                    >
                      Back
                    </SignInButton>
                  </div>
                </form>
              )}

              {/* Divider - Only show on Step 1 */}
              {currentStep === 1 && (
                <>
                  <div className="relative my-5">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-200" />
                    </div>
                    <div className="relative flex justify-center text-xs">
                      <span className="px-3 bg-white text-gray-400">
                        Already have an account?
                      </span>
                    </div>
                  </div>

                  {/* Back to Sign In Button */}
                  <SignInButton
                    variant="outline"
                    fullWidth
                    onClick={onBackToSignIn}
                    disabled={isLoading}
                    type="button"
                  >
                    Sign In Instead
                  </SignInButton>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}