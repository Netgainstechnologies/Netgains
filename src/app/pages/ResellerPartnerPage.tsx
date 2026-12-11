import { useState } from 'react';
import { motion } from 'motion/react';
import { Header } from '../components/shared/Header';
import { Footer } from '../components/shared/Footer';
import { Breadcrumb } from '../components/shared/Breadcrumb';
import { SEOHead } from '../components/shared/SEOHead';
import { 
  DollarSign, 
  Shield, 
  Users, 
  Headphones, 
  TrendingUp,
  Award,
  Lock,
  FileText,
  ChevronRight,
  Building2,
  Code,
  Cloud,
  Briefcase,
  CheckCircle2,
  BarChart3,
  Zap,
  Target,
  ArrowRight,
  Mail,
  Phone,
  ExternalLink,
  Globe
} from 'lucide-react';

interface ResellerPartnerPageProps {
  onNavigate?: (page: string) => void;
}

export function ResellerPartnerPage({ onNavigate }: ResellerPartnerPageProps) {
  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    website: '',
    partnerType: '',
    region: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');
    setSubmitSuccess(false);

    try {
      // Get Supabase project info
      const { projectId, publicAnonKey } = await import('/utils/supabase/info');
      
      console.log('Submitting partner application:', formData);
      
      // Submit to backend
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-db37aaf0/partner-applications`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`
          },
          body: JSON.stringify(formData)
        }
      );

      const result = await response.json();

      console.log('Partner application response:', result);

      if (!response.ok) {
        console.error('Partner application submission failed:', result);
        throw new Error(result.error || 'Failed to submit application');
      }

      console.log('Partner application submitted successfully:', result.applicationId);
      
      // Show success message (form will stay hidden until page refresh)
      setSubmitSuccess(true);
      
      // Scroll to top of form to show success message
      const formElement = document.getElementById('partner-application-form');
      if (formElement) {
        const offset = 80;
        const elementPosition = formElement.getBoundingClientRect().top + window.pageYOffset;
        window.scrollTo({
          top: elementPosition - offset,
          behavior: 'smooth'
        });
      }

    } catch (error) {
      console.error('Error submitting partner application:', error);
      setSubmitError(error instanceof Error ? error.message : 'Failed to submit application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToForm = () => {
    const element = document.getElementById('partner-application-form');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
    }
  };

  const scrollToLogin = () => {
    const element = document.getElementById('partner-login-section');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <SEOHead
        title="Reseller & Partner Program - NetGains Enterprise SaaS Solutions"
        description="Join NetGains' Reseller & Partner Program. Deliver enterprise-grade messaging, compliance hosting, and secure infrastructure solutions to your clients. Apply today."
        canonicalUrl="https://www.netgainstechnologies.com/resellerpartner"
        robots="index, follow"
      />
      
      <div className="min-h-screen bg-white">
        <Header onNavigate={onNavigate} activeService="" />
        
        <main>
          {/* Breadcrumb */}
          <Breadcrumb
            items={[
              { label: 'Partner Program' }
            ]}
            onNavigate={onNavigate}
          />

          {/* Hero Section - Split Layout */}
          <section className="relative bg-gradient-to-br from-gray-50 via-white to-gray-50 py-16 sm:py-20 lg:py-24 px-4 overflow-hidden">
            {/* Subtle background pattern */}
            <div className="absolute inset-0 opacity-5 pointer-events-none">
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#0061bb] rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#cf8c4d] rounded-full blur-3xl"></div>
            </div>

            <div className="max-w-7xl mx-auto relative">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                {/* Left Side - Content */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7 }}
                >
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#0061bb]/10 rounded-full mb-6">
                    <Award className="w-4 h-4 text-[#0061bb]" />
                    <span className="text-sm font-semibold text-[#0061bb]">Trusted by Enterprise Partners</span>
                  </div>

                  <h1 className="text-4xl sm:text-5xl lg:text-6xl mb-6 text-gray-900 leading-tight">
                    Join the NetGains Partner Program
                  </h1>
                  
                  <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed">
                    Expand your portfolio with enterprise-grade SaaS solutions. Earn competitive margins, access dedicated support, and grow your business with NetGains.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 mb-8">
                    <button
                      onClick={scrollToForm}
                      className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0061bb] text-white font-semibold rounded-lg hover:bg-[#4d90cf] transition-all duration-200 shadow-lg hover:shadow-xl"
                    >
                      Become a Partner
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button
                      onClick={scrollToLogin}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-gray-900 font-semibold rounded-lg border-2 border-gray-300 hover:border-[#0061bb] hover:text-[#0061bb] transition-all duration-200"
                    >
                      <Lock className="w-5 h-5" />
                      Partner Login
                    </button>
                  </div>

                  {/* Trust Indicators */}
                  <div className="flex flex-wrap gap-6 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-[#0061bb]" />
                      <span>Enterprise Security</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-[#0061bb]" />
                      <span>24/7 Partner Support</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-[#0061bb]" />
                      <span>Recurring Revenue</span>
                    </div>
                  </div>
                </motion.div>

                {/* Right Side - Visual Card */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="relative"
                >
                  <div className="relative bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-2xl border border-gray-200">
                    {/* Accent border */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0061bb] via-[#4d90cf] to-[#cf8c4d] rounded-t-2xl"></div>
                    
                    <div className="space-y-6">
                      {/* Metric 1 */}
                      <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
                        <div className="w-12 h-12 rounded-lg bg-[#0061bb]/10 flex items-center justify-center flex-shrink-0">
                          <TrendingUp className="w-6 h-6 text-[#0061bb]" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-gray-900">25-40%</div>
                          <div className="text-sm text-gray-600">Partner Margins</div>
                        </div>
                      </div>

                      {/* Metric 2 */}
                      <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
                        <div className="w-12 h-12 rounded-lg bg-[#cf8c4d]/10 flex items-center justify-center flex-shrink-0">
                          <Users className="w-6 h-6 text-[#cf8c4d]" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-gray-900">500+</div>
                          <div className="text-sm text-gray-600">Active Partners Worldwide</div>
                        </div>
                      </div>

                      {/* Metric 3 */}
                      <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
                        <div className="w-12 h-12 rounded-lg bg-[#66a0d6]/10 flex items-center justify-center flex-shrink-0">
                          <BarChart3 className="w-6 h-6 text-[#66a0d6]" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-gray-900">$50M+</div>
                          <div className="text-sm text-gray-600">Annual Partner Revenue</div>
                        </div>
                      </div>

                      {/* Metric 4 */}
                      <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
                        <div className="w-12 h-12 rounded-lg bg-[#99c0e4]/10 flex items-center justify-center flex-shrink-0">
                          <Award className="w-6 h-6 text-[#4d90cf]" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-gray-900">20+ Years</div>
                          <div className="text-sm text-gray-600">Enterprise Experience</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Benefits Section - Modern SaaS Cards */}
          <section className="bg-white py-16 sm:py-20 px-4">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl sm:text-4xl mb-4 text-gray-900">
                  Why Partner With NetGains
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Everything you need to succeed as a partner — from sales enablement to technical support
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Benefit 1 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="group bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-[#0061bb] hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-xl bg-[#0061bb]/10 flex items-center justify-center mb-4 group-hover:bg-[#0061bb] transition-colors duration-300">
                    <BarChart3 className="w-7 h-7 text-[#0061bb] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl mb-3 text-gray-900">
                    Real-Time Dashboard Tracking
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Monitor sales, commissions, and customer activity in real-time through your dedicated partner portal. Full visibility into your business performance.
                  </p>
                </motion.div>

                {/* Benefit 2 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="group bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-[#4d90cf] hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-xl bg-[#4d90cf]/10 flex items-center justify-center mb-4 group-hover:bg-[#4d90cf] transition-colors duration-300">
                    <DollarSign className="w-7 h-7 text-[#4d90cf] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl mb-3 text-gray-900">
                    Exclusive Pricing & Margins
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Competitive 25-40% partner margins with transparent pricing. Tiered benefits unlock higher margins as your business grows with us.
                  </p>
                </motion.div>

                {/* Benefit 3 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="group bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-[#66a0d6] hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-xl bg-[#66a0d6]/10 flex items-center justify-center mb-4 group-hover:bg-[#66a0d6] transition-colors duration-300">
                    <Shield className="w-7 h-7 text-[#66a0d6] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl mb-3 text-gray-900">
                    Enterprise Security & Compliance
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    SOC 2, ISO 27001, and GDPR compliant solutions. Sell confidently to regulated industries and financial institutions.
                  </p>
                </motion.div>

                {/* Benefit 4 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="group bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-[#80b0dd] hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-xl bg-[#80b0dd]/10 flex items-center justify-center mb-4 group-hover:bg-[#80b0dd] transition-colors duration-300">
                    <Headphones className="w-7 h-7 text-[#80b0dd] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl mb-3 text-gray-900">
                    Dedicated Partner Support
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Priority technical support and dedicated partner success manager. We ensure your clients receive exceptional service 24/7.
                  </p>
                </motion.div>

                {/* Benefit 5 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="group bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-[#99c0e4] hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-xl bg-[#99c0e4]/10 flex items-center justify-center mb-4 group-hover:bg-[#99c0e4] transition-colors duration-300">
                    <Target className="w-7 h-7 text-[#99c0e4] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl mb-3 text-gray-900">
                    Sales Enablement Resources
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Complete sales toolkit including demo environments, proposal templates, competitive battle cards, and pricing calculators.
                  </p>
                </motion.div>

                {/* Benefit 6 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="group bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-[#cf8c4d] hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-xl bg-[#cf8c4d]/10 flex items-center justify-center mb-4 group-hover:bg-[#cf8c4d] transition-colors duration-300">
                    <Zap className="w-7 h-7 text-[#cf8c4d] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl mb-3 text-gray-900">
                    Marketing Assistance
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Co-marketing opportunities, partner co-branding, campaign support, and lead generation programs to accelerate your growth.
                  </p>
                </motion.div>
              </div>
            </div>
          </section>

          {/* How It Works Section - 3 Steps */}
          <section className="bg-gray-50 py-16 sm:py-20 px-4">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl sm:text-4xl mb-4 text-gray-900">
                  How It Works
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Three simple steps to start selling enterprise solutions
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                {/* Connector line (desktop only) */}
                <div className="hidden md:block absolute top-16 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-[#0061bb] via-[#66a0d6] to-[#cf8c4d]" style={{ top: '64px' }}></div>

                {/* Step 1 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="relative"
                >
                  <div className="bg-white rounded-2xl p-8 text-center shadow-md border border-gray-200 relative z-10">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#0061bb] to-[#4d90cf] flex items-center justify-center mb-6 mx-auto shadow-lg">
                      <span className="text-2xl font-bold text-white">1</span>
                    </div>
                    <h3 className="text-xl mb-3 text-gray-900">
                      Apply for Partnership
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      Submit your application with business details. Our team reviews within 2-3 business days.
                    </p>
                  </div>
                </motion.div>

                {/* Step 2 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="relative"
                >
                  <div className="bg-white rounded-2xl p-8 text-center shadow-md border border-gray-200 relative z-10">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#66a0d6] to-[#80b0dd] flex items-center justify-center mb-6 mx-auto shadow-lg">
                      <span className="text-2xl font-bold text-white">2</span>
                    </div>
                    <h3 className="text-xl mb-3 text-gray-900">
                      Get Approved & Onboarded
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      Complete onboarding with product training, sales enablement, and portal access setup.
                    </p>
                  </div>
                </motion.div>

                {/* Step 3 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="relative"
                >
                  <div className="bg-white rounded-2xl p-8 text-center shadow-md border border-gray-200 relative z-10">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#cf8c4d] to-[#d69c66] flex items-center justify-center mb-6 mx-auto shadow-lg">
                      <span className="text-2xl font-bold text-white">3</span>
                    </div>
                    <h3 className="text-xl mb-3 text-gray-900">
                      Start Selling & Earning
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      Begin selling to clients with full support from your dedicated partner success manager.
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Partner Login Section - Enhanced */}
          <section id="partner-login-section" className="bg-white py-16 sm:py-20 px-4 scroll-mt-24">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Left - Login Form */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 sm:p-10 border-2 border-gray-200 shadow-xl">
                    {/* Accent bar */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0061bb] via-[#4d90cf] to-[#cf8c4d] rounded-t-2xl"></div>

                    <div className="mb-6">
                      <h2 className="text-2xl sm:text-3xl mb-3 text-gray-900">
                        Reseller Portal Sign-In
                      </h2>
                      <p className="text-gray-600">
                        Access your partner dashboard to manage sales, track commissions, and access resources.
                      </p>
                    </div>

                    <form className="space-y-5">
                      <div>
                        <label htmlFor="login-email" className="block text-sm font-semibold text-gray-700 mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          id="login-email"
                          placeholder="partner@company.com"
                          className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-[#0061bb] focus:ring-2 focus:ring-[#0061bb]/20 outline-none transition-all"
                        />
                      </div>

                      <div>
                        <label htmlFor="login-password" className="block text-sm font-semibold text-gray-700 mb-2">
                          Password
                        </label>
                        <input
                          type="password"
                          id="login-password"
                          placeholder="Enter your password"
                          className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-[#0061bb] focus:ring-2 focus:ring-[#0061bb]/20 outline-none transition-all"
                        />
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#0061bb] focus:ring-[#0061bb]" />
                          <span className="text-gray-600">Remember me</span>
                        </label>
                        <a href="#" className="text-[#0061bb] hover:text-[#4d90cf] font-medium">Forgot password?</a>
                      </div>

                      <button
                        type="submit"
                        className="w-full group inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0061bb] text-white font-semibold rounded-lg hover:bg-[#4d90cf] transition-all duration-200 shadow-lg"
                      >
                        Sign In to Portal
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </form>

                    {/* Trust indicators */}
                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <div className="flex flex-wrap gap-4 justify-center text-xs text-gray-600">
                        <div className="flex items-center gap-1.5">
                          <Lock className="w-4 h-4 text-[#0061bb]" />
                          <span>Secure Access</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Shield className="w-4 h-4 text-[#0061bb]" />
                          <span>Encrypted Login</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Award className="w-4 h-4 text-[#0061bb]" />
                          <span>Enterprise Grade</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Right - Benefits */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-2xl sm:text-3xl mb-4 text-gray-900">
                      Partner Portal Features
                    </h3>
                    <p className="text-lg text-gray-600 mb-8">
                      Everything you need to manage your partnership in one place
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
                      <div className="w-10 h-10 rounded-lg bg-[#0061bb]/10 flex items-center justify-center flex-shrink-0">
                        <BarChart3 className="w-5 h-5 text-[#0061bb]" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">Real-Time Analytics</h4>
                        <p className="text-sm text-gray-600">Track sales performance, revenue, and customer metrics</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
                      <div className="w-10 h-10 rounded-lg bg-[#66a0d6]/10 flex items-center justify-center flex-shrink-0">
                        <DollarSign className="w-5 h-5 text-[#66a0d6]" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">Commission Tracking</h4>
                        <p className="text-sm text-gray-600">View earnings, payment history, and pending commissions</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
                      <div className="w-10 h-10 rounded-lg bg-[#cf8c4d]/10 flex items-center justify-center flex-shrink-0">
                        <FileText className="w-5 h-5 text-[#cf8c4d]" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">Sales Resources</h4>
                        <p className="text-sm text-gray-600">Access proposals, case studies, and marketing materials</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
                      <div className="w-10 h-10 rounded-lg bg-[#99c0e4]/10 flex items-center justify-center flex-shrink-0">
                        <Headphones className="w-5 h-5 text-[#99c0e4]" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">Support Access</h4>
                        <p className="text-sm text-gray-600">Direct line to technical and partner success teams</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Social Proof Section */}
          <section className="bg-gradient-to-br from-gray-50 to-white py-16 sm:py-20 px-4 border-y border-gray-200">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl sm:text-4xl mb-4 text-gray-900">
                  Trusted by Partners Worldwide
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Join hundreds of partners delivering enterprise solutions with NetGains
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Stat 1 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-[#0061bb]/10 flex items-center justify-center mx-auto mb-4">
                    <Globe className="w-8 h-8 text-[#0061bb]" />
                  </div>
                  <div className="text-4xl font-bold text-gray-900 mb-2">500+</div>
                  <div className="text-lg text-gray-600">Partners Worldwide</div>
                </motion.div>

                {/* Stat 2 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-[#66a0d6]/10 flex items-center justify-center mx-auto mb-4">
                    <Award className="w-8 h-8 text-[#66a0d6]" />
                  </div>
                  <div className="text-4xl font-bold text-gray-900 mb-2">20+</div>
                  <div className="text-lg text-gray-600">Years in Business</div>
                </motion.div>

                {/* Stat 3 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-[#cf8c4d]/10 flex items-center justify-center mx-auto mb-4">
                    <Building2 className="w-8 h-8 text-[#cf8c4d]" />
                  </div>
                  <div className="text-4xl font-bold text-gray-900 mb-2">10,000+</div>
                  <div className="text-lg text-gray-600">Enterprise Clients</div>
                </motion.div>
              </div>

              {/* Partner testimonial */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-16 max-w-4xl mx-auto"
              >
                <div className="bg-white rounded-2xl p-8 sm:p-10 shadow-lg border border-gray-200">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#0061bb] to-[#4d90cf] flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
                      RS
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 text-lg">Rajesh Sharma</div>
                      <div className="text-gray-600">CEO, TechBridge Solutions</div>
                      <div className="flex gap-1 mt-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <svg key={star} className="w-5 h-5 text-[#cf8c4d]" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-700 text-lg leading-relaxed italic">
                    "Partnering with NetGains has been transformative for our business. Their enterprise-grade solutions, combined with exceptional partner support, have enabled us to expand into regulated industries we couldn't serve before. The recurring revenue model provides stability, and the margins are the best we've seen in the industry."
                  </p>
                </div>
              </motion.div>
            </div>
          </section>

          {/* What You Can Resell */}
          <section className="bg-white py-16 sm:py-20 px-4">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl sm:text-4xl mb-4 text-gray-900">
                  Enterprise Solutions Portfolio
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Deliver mission-critical infrastructure solutions to your clients
                </p>
              </motion.div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Solution 1 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 border-2 border-gray-200 hover:border-[#0061bb] hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-16 h-16 rounded-xl bg-[#0061bb]/10 flex items-center justify-center mb-6">
                    <Mail className="w-8 h-8 text-[#0061bb]" />
                  </div>
                  <h3 className="text-2xl mb-4 text-gray-900">
                    Enterprise Messaging Solutions
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    High-volume email delivery infrastructure, transactional messaging APIs, and secure internal collaboration platforms.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-[#0061bb] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">99.9% uptime SLA guarantee</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-[#0061bb] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Real-time messaging APIs</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-[#0061bb] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Enterprise-grade deliverability</span>
                    </li>
                  </ul>
                </motion.div>

                {/* Solution 2 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 border-2 border-gray-200 hover:border-[#66a0d6] hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-16 h-16 rounded-xl bg-[#66a0d6]/10 flex items-center justify-center mb-6">
                    <Shield className="w-8 h-8 text-[#66a0d6]" />
                  </div>
                  <h3 className="text-2xl mb-4 text-gray-900">
                    Compliance-Driven Hosting
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    Secure, auditable hosting infrastructure meeting stringent regulatory requirements for financial services.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-[#66a0d6] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">SOC 2 & ISO 27001 certified</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-[#66a0d6] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">GDPR & data residency compliance</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-[#66a0d6] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">24/7 monitoring & support</span>
                    </li>
                  </ul>
                </motion.div>

                {/* Solution 3 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 border-2 border-gray-200 hover:border-[#cf8c4d] hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-16 h-16 rounded-xl bg-[#cf8c4d]/10 flex items-center justify-center mb-6">
                    <Cloud className="w-8 h-8 text-[#cf8c4d]" />
                  </div>
                  <h3 className="text-2xl mb-4 text-gray-900">
                    Secure Infrastructure & APIs
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    Scalable cloud infrastructure, secure APIs, and integration frameworks for enterprise applications.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-[#cf8c4d] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">RESTful & SOAP APIs</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-[#cf8c4d] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Enterprise-grade security</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-[#cf8c4d] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Scalable infrastructure</span>
                    </li>
                  </ul>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Partner Types */}
          <section className="bg-gray-50 py-16 sm:py-20 px-4">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl sm:text-4xl mb-4 text-gray-900">
                  Partner Types
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Choose the partnership model that aligns with your business
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Partner Type 1 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-[#0061bb] hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-[#0061bb]/10 flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-6 h-6 text-[#0061bb]" />
                    </div>
                    <div>
                      <h3 className="text-xl mb-2 text-gray-900">Reseller</h3>
                      <p className="text-gray-600 leading-relaxed">
                        Resell our complete suite of enterprise SaaS solutions under your brand. Perfect for VARs and technology distributors.
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Partner Type 2 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-[#4d90cf] hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-[#4d90cf]/10 flex items-center justify-center flex-shrink-0">
                      <Code className="w-6 h-6 text-[#4d90cf]" />
                    </div>
                    <div>
                      <h3 className="text-xl mb-2 text-gray-900">System Integrator</h3>
                      <p className="text-gray-600 leading-relaxed">
                        Integrate our messaging and API solutions into complex enterprise IT environments for financial institutions.
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Partner Type 3 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-[#66a0d6] hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-[#66a0d6]/10 flex items-center justify-center flex-shrink-0">
                      <Cloud className="w-6 h-6 text-[#66a0d6]" />
                    </div>
                    <div>
                      <h3 className="text-xl mb-2 text-gray-900">Managed Service Provider</h3>
                      <p className="text-gray-600 leading-relaxed">
                        Deliver our solutions as part of your managed services offering. Perfect for MSPs providing comprehensive IT management.
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Partner Type 4 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-[#cf8c4d] hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-[#cf8c4d]/10 flex items-center justify-center flex-shrink-0">
                      <Briefcase className="w-6 h-6 text-[#cf8c4d]" />
                    </div>
                    <div>
                      <h3 className="text-xl mb-2 text-gray-900">IT / Technology Consultant</h3>
                      <p className="text-gray-600 leading-relaxed">
                        Recommend and implement our solutions as part of your technology advisory services for enterprise clients.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Partner Application Form */}
          <section id="partner-application-form" className="bg-white py-16 sm:py-20 px-4 scroll-mt-24">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl sm:text-4xl mb-4 text-gray-900">
                  Apply to Become a Partner
                </h2>
                <p className="text-lg text-gray-600">
                  Complete the form below and our partner team will review your application within 2-3 business days
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 sm:p-10 border-2 border-gray-200 shadow-xl"
              >
                {submitSuccess ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-10 h-10 text-green-600" />
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-green-900 mb-4">Application Submitted Successfully!</h3>
                    <p className="text-gray-700 mb-8 max-w-md mx-auto text-lg">
                      Thank you for your interest in becoming a NetGains partner!
                    </p>
                    <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 max-w-lg mx-auto">
                      <h4 className="font-semibold text-blue-900 mb-3 text-lg">What Happens Next?</h4>
                      <ul className="text-left text-blue-800 space-y-2">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <span>Our partner team will review your application</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <span>We'll contact you within 2-3 business days</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <span>We'll discuss partnership opportunities tailored to your business</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                ) : (
                  <>
                    {/* Error Message */}
                    {submitError && (
                      <div className="mb-6 p-4 bg-red-50 border-2 border-red-200 rounded-lg">
                        <div className="flex items-start gap-3">
                          <div className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-white text-xs font-bold">!</span>
                          </div>
                          <div>
                            <h3 className="font-semibold text-red-900 mb-1">Submission Failed</h3>
                            <p className="text-sm text-red-700">{submitError}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="companyName" className="block text-sm font-semibold text-gray-700 mb-2">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        id="companyName"
                        name="companyName"
                        required
                        value={formData.companyName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-[#0061bb] focus:ring-2 focus:ring-[#0061bb]/20 outline-none transition-all"
                        placeholder="Your Company Ltd."
                      />
                    </div>

                    <div>
                      <label htmlFor="contactName" className="block text-sm font-semibold text-gray-700 mb-2">
                        Contact Person Name *
                      </label>
                      <input
                        type="text"
                        id="contactName"
                        name="contactName"
                        required
                        value={formData.contactName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-[#0061bb] focus:ring-2 focus:ring-[#0061bb]/20 outline-none transition-all"
                        placeholder="John Smith"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                        Business Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-[#0061bb] focus:ring-2 focus:ring-[#0061bb]/20 outline-none transition-all"
                        placeholder="john@company.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-[#0061bb] focus:ring-2 focus:ring-[#0061bb]/20 outline-none transition-all"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="website" className="block text-sm font-semibold text-gray-700 mb-2">
                      Company Website (Optional)
                    </label>
                    <input
                      type="url"
                      id="website"
                      name="website"
                      value={formData.website}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-[#0061bb] focus:ring-2 focus:ring-[#0061bb]/20 outline-none transition-all"
                      placeholder="https://www.yourcompany.com"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="partnerType" className="block text-sm font-semibold text-gray-700 mb-2">
                        Partner Type *
                      </label>
                      <select
                        id="partnerType"
                        name="partnerType"
                        required
                        value={formData.partnerType}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-[#0061bb] focus:ring-2 focus:ring-[#0061bb]/20 outline-none transition-all bg-white"
                      >
                        <option value="">Select partner type</option>
                        <option value="reseller">Reseller</option>
                        <option value="system-integrator">System Integrator</option>
                        <option value="msp">Managed Service Provider (MSP)</option>
                        <option value="consultant">IT / Technology Consultant</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="region" className="block text-sm font-semibold text-gray-700 mb-2">
                        Region / Country *
                      </label>
                      <input
                        type="text"
                        id="region"
                        name="region"
                        required
                        value={formData.region}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-[#0061bb] focus:ring-2 focus:ring-[#0061bb]/20 outline-none transition-all"
                        placeholder="United States"
                      />
                    </div>
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full group inline-flex items-center justify-center gap-2 px-8 py-4 text-white font-semibold rounded-lg transition-all duration-200 shadow-lg ${
                        isSubmitting 
                          ? 'bg-gray-400 cursor-not-allowed' 
                          : 'bg-[#0061bb] hover:bg-[#4d90cf] hover:shadow-xl'
                      }`}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="inline-block animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                          Submitting...
                        </>
                      ) : (
                        <>
                          Submit Partner Application
                          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-sm text-gray-500 text-center mt-4">
                    Our partner team will review and contact you within 2–3 business days.
                  </p>
                </form>
                  </>
                )}
              </motion.div>
            </div>
          </section>

          {/* Final Conversion CTA */}
          <section className="relative bg-gradient-to-br from-[#0061bb] to-[#4d90cf] py-16 sm:py-20 px-4 overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
            </div>

            <motion.div
              className="max-w-4xl mx-auto text-center relative z-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-6 text-white leading-tight">
                Ready to Grow with NetGains?
              </h2>
              <p className="text-lg sm:text-xl text-white/90 mb-10 leading-relaxed max-w-2xl mx-auto">
                Join our partner ecosystem and start delivering enterprise-grade SaaS solutions to your clients today. Unlock new revenue streams and grow your business with industry-leading solutions.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={scrollToForm}
                  className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#0061bb] font-semibold rounded-lg hover:bg-gray-50 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  Apply for Partnership
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => onNavigate?.('contact')}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent text-white font-semibold rounded-lg border-2 border-white hover:bg-white/10 transition-all duration-200"
                >
                  <Phone className="w-5 h-5" />
                  Contact Partner Team
                </button>
              </div>

              {/* Contact info */}
              <div className="mt-10 pt-10 border-t border-white/20">
                <p className="text-white/80 mb-4">Questions about the partner program?</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center text-white">
                  <a href="mailto:partners@netgains.com" className="inline-flex items-center gap-2 hover:text-white/80 transition-colors">
                    <Mail className="w-5 h-5" />
                    <span>partners@netgains.com</span>
                  </a>
                  <a href="tel:+1234567890" className="inline-flex items-center gap-2 hover:text-white/80 transition-colors">
                    <Phone className="w-5 h-5" />
                    <span>+1 (234) 567-890</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </section>
        </main>
        
        <Footer onNavigate={onNavigate} />
      </div>
    </>
  );
}
