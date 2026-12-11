import { useState, useEffect } from 'react';
import { ArrowLeft, Phone, Mail, MapPin, Clock, Check } from 'lucide-react';
import { getProductMetadata, getProductDisplayName } from "../../utils/productMetadata";
import { Button } from "../ui/button";
import { SEOHead } from "../shared/SEOHead";
import { Header } from "../shared/Header";
import { Footer } from "../shared/Footer";

interface ContactPageProps {
  preselectedService?: string | null;
  onNavigate?: (page: string) => void;
  previousPage?: string;
}

/**
 * ContactPage Component
 * 
 * Service Selection Logic:
 * - When navigating from a specific service page (e.g., /m3c, /dlp, /dnssync), 
 *   the service is preselected via URL parameter: contact?service=servicename
 * - When navigating from Home, Header, or Footer (no service parameter),
 *   NO service is preselected - the dropdown shows "Select a service..."
 * - Manual selections are persisted in localStorage to survive page refreshes
 * - When a preselected service is passed, localStorage is cleared to avoid conflicts
 * - Service selection is mandatory and will show an error if not selected on submit
 */
export function ContactPage({ preselectedService, onNavigate, previousPage = 'home' }: ContactPageProps) {
  // Clear localStorage immediately if no preselected service and coming from home
  // if (!preselectedService && previousPage === 'home') {
  //   localStorage.removeItem('contactFormServiceSelection');
  // }

  // Initialize form with localStorage support for manual selections
  const getInitialServiceSelection = () => {
    // If coming from a specific service page, use that
    if (preselectedService) {
      return preselectedService;
    }
    // If coming from home/landing page, don't use localStorage - start fresh
    if (previousPage === 'home') {
      return "";
    }
    // Otherwise, check if user had manually selected something (persist on refresh)
    // const savedSelection = localStorage.getItem('contactFormServiceSelection');
    // Only use saved selection if it's still valid and no preselected service is passed
     // localStorage is only available in the browser
    if (typeof window !== 'undefined') {
      const savedSelection = window.localStorage.getItem(
        'contactFormServiceSelection'
    );

      if (savedSelection && !preselectedService) {
        return savedSelection;
      }
    }
    // Default to empty (no selection)
    return "";
  };

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    serviceOfInterest: getInitialServiceSelection(),
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [emailTouched, setEmailTouched] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const serviceOptions = [
    { value: "officeconnect", label: "OfficeConnect" },
    { value: "smarthybrid", label: "SmartHybrid" },
    { value: "m3c", label: "M3C Quantum" },
    { value: "googleworkspace", label: "Google Workspace" },
    { value: "microsoft365", label: "Microsoft 365" },
    { value: "spamfence", label: "SpamFence" },
    { value: "wafence", label: "WaFence" },
    { value: "dlp", label: "DLP" },
    { value: "promo", label: "M3C Promo" },
    { value: "dnssync", label: "DNSSync" },
    { value: "flexcloud", label: "FlexCloud Platform" },
    { value: "esigner", label: "eSigner.NET" },
    { value: "trove", label: "Trove" },
    { value: "trovem365", label: "Trove.M365" },
  ];

  // Handle preselected service changes (when navigating from different pages)
  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    if (preselectedService) {
      setFormData((prev) => ({
        ...prev,
        serviceOfInterest: preselectedService,
      }));

      window.localStorage.removeItem(
        'contactFormServiceSelection'
      );
      return;
    }

    if (previousPage === 'home') {
      window.localStorage.removeItem(
        'contactFormServiceSelection'
      );

      setFormData((prev) => ({
        ...prev,
        serviceOfInterest: "",
      }));
    }
    // if (preselectedService) {
    //   setFormData((prev) => ({
    //     ...prev,
    //     serviceOfInterest: preselectedService,
    //   }));
    //   // Clear any saved manual selection when a service is preselected
    //   localStorage.removeItem('contactFormServiceSelection');
    // }
    // // If coming from home page, clear localStorage to start fresh
    // if (previousPage === 'home') {
    //   localStorage.removeItem('contactFormServiceSelection');
    //   setFormData((prev) => ({
    //     ...prev,
    //     serviceOfInterest: "",
    //   }));
    // }
  }, [preselectedService, previousPage]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
      if (
        typeof window !== 'undefined' &&
        name === 'serviceOfInterest' &&
        value &&
        !preselectedService
      ) {
        window.localStorage.setItem(
          'contactFormServiceSelection',
          value
        );
      } else if (
        typeof window !== 'undefined' &&
        name === 'serviceOfInterest' &&
        !value
      ) {
        window.localStorage.removeItem(
          'contactFormServiceSelection'
        );
      }
    // // Save manual service selection to localStorage
    // if (name === 'serviceOfInterest' && value && !preselectedService) {
    //   localStorage.setItem('contactFormServiceSelection', value);
    // } else if (name === 'serviceOfInterest' && !value) {
    //   localStorage.removeItem('contactFormServiceSelection');
    // }
    
    // Real-time email validation
    if (name === 'email' && emailTouched) {
      validateEmail(value);
    }
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateEmail = (email: string) => {
    if (!email.trim()) {
      setErrors((prev) => ({ ...prev, email: "" }));
      return;
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrors((prev) => ({ ...prev, email: "Please enter a valid email" }));
      return;
    }
    
    // Business email validation - reject common free email providers
    const emailDomain = email.split('@')[1]?.toLowerCase();
    const freeEmailProviders = [
      'gmail.com',
      'yahoo.com',
      'yahoo.co.in',
      'yahoo.co.uk',
      'hotmail.com',
      'outlook.com',
      'live.com',
      'msn.com',
      'aol.com',
      'icloud.com',
      'me.com',
      'mac.com',
      'protonmail.com',
      'proton.me',
      'mail.com',
      'yandex.com',
      'zoho.com',
      'gmx.com',
      'inbox.com',
      'rediffmail.com',
      'rediff.com'
    ];
    
    if (emailDomain && freeEmailProviders.includes(emailDomain)) {
      setErrors((prev) => ({ ...prev, email: "Please use a business email address, not a personal email." }));
    } else {
      setErrors((prev) => ({ ...prev, email: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    } else {
      // Business email validation - reject common free email providers
      const emailDomain = formData.email.split('@')[1]?.toLowerCase();
      const freeEmailProviders = [
        'gmail.com',
        'yahoo.com',
        'yahoo.co.in',
        'yahoo.co.uk',
        'hotmail.com',
        'outlook.com',
        'live.com',
        'msn.com',
        'aol.com',
        'icloud.com',
        'me.com',
        'mac.com',
        'protonmail.com',
        'proton.me',
        'mail.com',
        'yandex.com',
        'zoho.com',
        'gmx.com',
        'inbox.com',
        'rediffmail.com',
        'rediff.com'
      ];
      
      if (emailDomain && freeEmailProviders.includes(emailDomain)) {
        newErrors.email = "Please use a business email address.";
      }
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsSubmitting(true);
      setSubmitError('');
      
      try {
        // Get Supabase project info
        const { projectId, publicAnonKey } = await import('/utils/supabase/info');
        
        // Submit to backend
        const response = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-db37aaf0/contact-submissions`,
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

        if (!response.ok) {
          throw new Error(result.error || 'Failed to submit contact form');
        }

        console.log('Contact form submitted successfully:', result.submissionId);
        setIsSubmitted(true);

      } catch (error) {
        console.error('Error submitting contact form:', error);
        setSubmitError(error instanceof Error ? error.message : 'Failed to submit contact form. Please try again.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  // Get product metadata for SEO and display
  const productMeta = getProductMetadata(preselectedService);
  const pageTitle = productMeta 
    ? `Contact ${productMeta.displayName}` 
    : "Get in Touch";
  const pageDescription = productMeta
    ? productMeta.seoDescription
    : "Have questions about our products or need assistance? Our team is here to help. Fill out the form below and we'll get back to you within 24 hours.";

  return (
    <>
      <SEOHead
        title={pageTitle}
        description={pageDescription}
      />

      <Header onNavigate={onNavigate} activeService="" />
      
      {/* Sticky page navigation below the shared Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 shadow-sm z-[30]">
        <div className="container-standard py-2.5 sm:py-3 md:py-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 md:gap-4 min-w-0">
              {/* Back Button - Always navigate to previous page */}
              <Button
                variant="ghost"
                onClick={() => onNavigate?.(previousPage)}
                className="text-gray-700 hover:text-gray-900 hover:bg-gray-100 flex-shrink-0 px-2 sm:px-3"
              >
                <ArrowLeft className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">Back to Main</span>
              </Button>
              
              {/* Vertical Divider */}
              {productMeta && (
                <>
                  <div className="hidden sm:block h-6 w-px bg-gray-300"></div>
                  
                  {/* Product Title */}
                  <h2 className="text-sm sm:text-base lg:text-lg text-gray-900 hidden sm:block truncate">
                    {pageTitle}
                  </h2>
                </>
              )}
            </div>
            
            {/* Optional: Quick Contact Info */}
            <div className="hidden lg:flex items-center gap-4 xl:gap-6 text-sm text-gray-600">
              <a href="tel:+912248966000" className="flex items-center gap-2 hover:text-blue-600 transition-colors">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span className="whitespace-nowrap">+91-22-48966000</span>
              </a>
              <a href="mailto:sales@netgainstechnologies.com" className="flex items-center gap-2 hover:text-blue-600 transition-colors">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span className="whitespace-nowrap">sales@netgainstechnologies.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 pt-2 sm:pt-5 md:pt-7 pb-12 sm:pb-16 md:pb-20">
        <div className="container-standard px-4 sm:px-6 lg:px-8 px-4 sm:px-6 lg:px-8">
          {/* Header - Dynamic based on product */}
          <div className="text-center mb-8 md:mb-12">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl text-gray-900 mb-3 md:mb-4 px-4">{pageTitle}</h1>
            {productMeta && (
              <p className="text-base sm:text-lg text-blue-600 mb-2 md:mb-3 max-w-2xl mx-auto italic px-4">
                {productMeta.description}
              </p>
            )}
            <p className="text-sm sm:text-base lg:text-lg text-gray-600 max-w-2xl mx-auto px-4">
              {pageDescription}
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto max-w-7xl mx-auto">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-4 md:space-y-6">
              {/* Contact Cards */}
              <div className="bg-white rounded-2xl p-4 md:p-6 shadow-lg border border-gray-100">
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-[#0060b4] rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base sm:text-lg text-gray-900 mb-2">Email Us</h3>
                    <div className="space-y-1">
                      <a
                        href="mailto:sales@netgainstechnologies.com"
                        className="text-blue-600 hover:text-blue-700 transition-colors text-[11px] sm:text-xs md:text-sm block"
                        style={{
                          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='16'%3E%3Ctext x='0' y='12' fill='%234b5563' font-size='14' font-family='system-ui,-apple-system,sans-serif'%3Esales@netgainstechnologies.com%3C/text%3E%3C/svg%3E")`,
                          backgroundRepeat: 'no-repeat',
                          backgroundSize: 'contain',
                          display: 'inline-block',
                          width: '240px',
                          height: '16px',
                          textIndent: '-9999px',
                          overflow: 'hidden'
                        }}
                      >
                        sales@netgainstechnologies.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 md:p-6 shadow-lg border border-gray-100">
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-[#0060b4] rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg text-gray-900 mb-1">Call Us</h3>
                    <p className="text-gray-600 text-xs sm:text-sm mb-2">
                      Mon-Fri from 9am to 6pm IST
                    </p>
                    <div className="space-y-1">
                      <div className="text-gray-600 text-xs sm:text-sm">Sales:</div>
                      <a
                        href="tel:+912248966000"
                        className="text-blue-600 hover:text-blue-700 transition-colors text-sm sm:text-base block"
                      >
                        +91 22 4896 6000
                      </a>
                      <div className="text-gray-600 text-xs sm:text-sm mt-2">Office:</div>
                      <a
                        href="tel:+912248966000"
                        className="text-blue-600 hover:text-blue-700 transition-colors text-sm sm:text-base block"
                      >
                        +91 22 4896 6000
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 md:p-6 shadow-lg border border-gray-100">
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-[#0060b4] rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg text-gray-900 mb-1">Visit Us</h3>
                    <p className="text-gray-600 text-xs sm:text-sm">
                      NetGains Technologies Pvt. Ltd.<br />
                      507, Star Plaza, Chinchpada, <br />
                      M.G. Road, Borivali East,<br />
                      Mumbai – 400066, Maharashtra, India
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 md:p-6 shadow-lg border border-gray-100">
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-[#0060b4] rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg text-gray-900 mb-1">Business Hours</h3>
                    <p className="text-gray-600 text-xs sm:text-sm">
                      Monday - Friday: 9:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 2:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl p-5 md:p-8 shadow-xl border border-gray-100">
                {isSubmitted ? (
                  <div className="text-center py-8 md:py-12">
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
                      <Check className="w-8 h-8 md:w-10 md:h-10 text-green-600" />
                    </div>
                    <h2 className="text-2xl sm:text-3xl text-gray-900 mb-2 md:mb-3">Thank You!</h2>
                    <p className="text-sm sm:text-base text-gray-600 max-w-md mx-auto px-4">
                      Your enquiry has been submitted successfully. Our team will get back to you shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
                      {/* Name */}
                      <div>
                        <label htmlFor="name" className="block text-sm sm:text-base text-gray-900 mb-2">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                            errors.name
                              ? "border-red-300 focus:ring-red-200"
                              : "border-gray-200 focus:ring-blue-200 focus:border-blue-400"
                          }`}
                          placeholder="John Doe"
                        />
                        {errors.name && (
                          <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.name}</p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label htmlFor="email" className="block text-sm sm:text-base text-gray-900 mb-2">
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          onBlur={() => setEmailTouched(true)}
                          className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                            errors.email
                              ? "border-red-300 focus:ring-red-200"
                              : "border-gray-200 focus:ring-blue-200 focus:border-blue-400"
                          }`}
                          placeholder="john@company.com"
                        />
                        {emailTouched && errors.email && (
                          <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
                      {/* Company */}
                      <div>
                        <label htmlFor="company" className="block text-sm sm:text-base text-gray-900 mb-2">
                          Company Name
                        </label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                            errors.company
                              ? "border-red-300 focus:ring-red-200"
                              : "border-gray-200 focus:ring-blue-200 focus:border-blue-400"
                          }`}
                          placeholder="Acme Corporation"
                        />
                        {errors.company && (
                          <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.company}</p>
                        )}
                      </div>

                      {/* Phone */}
                      <div>
                        <label htmlFor="phone" className="block text-sm sm:text-base text-gray-900 mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                            errors.phone
                              ? "border-red-300 focus:ring-red-200"
                              : "border-gray-200 focus:ring-blue-200 focus:border-blue-400"
                          }`}
                          placeholder="+91 98765 43210"
                        />
                        {errors.phone && (
                          <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    {/* Service of Interest */}
                    <div>
                      <label htmlFor="serviceOfInterest" className="block text-sm sm:text-base text-gray-900 mb-2">
                        Service of Interest
                      </label>
                      <select
                        id="serviceOfInterest"
                        name="serviceOfInterest"
                        value={formData.serviceOfInterest}
                        onChange={handleChange}
                        className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                          errors.serviceOfInterest
                            ? "border-red-300 focus:ring-red-200"
                            : preselectedService && formData.serviceOfInterest === preselectedService
                            ? "border-blue-300 bg-blue-50 focus:ring-blue-200 focus:border-blue-400"
                            : "border-gray-200 focus:ring-blue-200 focus:border-blue-400"
                        } ${!formData.serviceOfInterest ? "text-gray-400 italic" : "text-gray-900"}`}
                      >
                        <option value="" disabled className="text-gray-400 italic">
                          Select a service...
                        </option>
                        {serviceOptions.map((service) => (
                          <option key={service.value} value={service.value} className="text-gray-900 font-normal not-italic">
                            {service.label}
                          </option>
                        ))}
                      </select>
                      {preselectedService && formData.serviceOfInterest === preselectedService && (
                        <p className="text-blue-600 text-xs sm:text-sm mt-2 flex items-center gap-1">
                          <svg className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path
                              fillRule="evenodd"
                              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span>We've selected this based on the page you came from. You can change it if needed.</span>
                        </p>
                      )}
                      {errors.serviceOfInterest && (
                        <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.serviceOfInterest}</p>
                      )}
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="block text-sm sm:text-base text-gray-900 mb-2">
                        Message <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={6}
                        className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border rounded-xl focus:outline-none focus:ring-2 transition-all resize-none ${
                          errors.message
                            ? "border-red-300 focus:ring-red-200"
                            : "border-gray-200 focus:ring-blue-200 focus:border-blue-400"
                        }`}
                        placeholder="Tell us about your requirements, questions, or how we can help..."
                      />
                      {errors.message && (
                        <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.message}</p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 text-sm sm:text-base bg-[#0060b4] text-white rounded-xl hover:bg-[#004d94] transition-all shadow-lg hover:shadow-xl"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Submitting...' : 'Send Message'}
                    </button>

                    {submitError && (
                      <p className="text-red-500 text-xs sm:text-sm mt-3 md:mt-4">
                        {submitError}
                      </p>
                    )}

                    <p className="text-gray-500 text-xs sm:text-sm mt-3 md:mt-4">
                      By submitting this form, you agree to our{" "}
                      <a 
                        href="#privacy" 
                        className="text-blue-600 hover:text-blue-700 cursor-pointer"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate?.('privacypolicy');
                        }}
                      >
                        Privacy Policy
                      </a>{" "}
                      and{" "}
                      <a 
                        href="#terms" 
                        className="text-blue-600 hover:text-blue-700 cursor-pointer"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate?.('termsofservice');
                        }}
                      >
                        Terms of Service
                      </a>
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-8 md:mt-12 bg-white rounded-2xl p-5 sm:p-6 md:p-8 shadow-lg border border-gray-100">
            <h2 className="text-xl sm:text-2xl text-gray-900 mb-4 sm:mb-6 text-center">Why Choose NetGains?</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              <div className="text-center p-4 rounded-xl border border-gray-100 hover:border-blue-200 transition-colors">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-3 md:mb-4">
                  <svg className="w-7 h-7 md:w-8 md:h-8 text-[#0060b4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-base sm:text-lg text-gray-900 mb-2">Indian Data Residency</h3>
                <p className="text-gray-600 text-xs sm:text-sm">
                  Your data stays in India, ensuring compliance with local regulations and faster access.
                </p>
              </div>

              <div className="text-center p-4 rounded-xl border border-gray-100 hover:border-blue-200 transition-colors">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-3 md:mb-4">
                  <svg className="w-7 h-7 md:w-8 md:h-8 text-[#0060b4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h3 className="text-base sm:text-lg text-gray-900 mb-2">24/7 Support</h3>
                <p className="text-gray-600 text-xs sm:text-sm">
                  Round-the-clock expert support to keep your business running smoothly.
                </p>
              </div>

              <div className="text-center p-4 rounded-xl border border-gray-100 hover:border-blue-200 transition-colors sm:col-span-2 lg:col-span-1">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-3 md:mb-4">
                  <svg className="w-7 h-7 md:w-8 md:h-8 text-[#0060b4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-base sm:text-lg text-gray-900 mb-2">Enterprise-Grade</h3>
                <p className="text-gray-600 text-xs sm:text-sm">
                  Scalable solutions built for businesses of all sizes, from startups to enterprises.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer onNavigate={onNavigate} />
    </>
  );
}
