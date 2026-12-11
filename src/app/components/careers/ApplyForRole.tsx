"use client";

import { useState } from "react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { Upload, Send } from "lucide-react";
import { toast } from "sonner";
import logoImage from "@/assets/a3f4e27285049d68939f3fb5b401c7e8f710b34f.png";

export function ApplyForRole() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    position: "",
    message: "",
  });
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePositionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, position: e.target.value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check file size (limit to 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error("File size must be less than 5MB");
        return;
      }
      // Check file type
      const allowedTypes = [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      ];
      if (!allowedTypes.includes(file.type)) {
        toast.error("Only PDF and DOC/DOCX files are allowed");
        return;
      }
      setResumeFile(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.fullName || !formData.email || !formData.phone || !formData.position) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (!resumeFile) {
      toast.error("Please upload your resume/CV");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    // Phone validation (basic)
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(formData.phone)) {
      toast.error("Please enter a valid phone number");
      return;
    }

    setIsSubmitting(true);

    try {
      // Convert resume file to base64
      const resumeBase64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64 = reader.result as string;
          resolve(base64.split(',')[1]); // Remove data:*/*;base64, prefix
        };
        reader.onerror = reject;
        reader.readAsDataURL(resumeFile);
      });

      // Get Supabase project info
      const { projectId, publicAnonKey } = await import('/utils/supabase/info');
      
      // Prepare application data
      const applicationData = {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        position: formData.position,
        message: formData.message,
        resumeFileName: resumeFile.name,
        resumeFileType: resumeFile.type,
        resumeFileSize: resumeFile.size,
        resumeBase64: resumeBase64
      };

      console.log('Submitting career application:', { 
        ...applicationData, 
        resumeBase64: '[BASE64 DATA]' 
      });
      
      // Submit to backend
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-db37aaf0/career-applications`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`
          },
          body: JSON.stringify(applicationData)
        }
      );

      const result = await response.json();

      if (!response.ok) {
        console.error('Career application submission failed:', result);
        throw new Error(result.error || 'Failed to submit application');
      }

      console.log('Career application submitted successfully:', result.applicationId);

      // Show success message with custom styling
      toast.success("Application Submitted Successfully!", {
        description: "Thank you for applying to NetGains Technologies. We'll review your application and get back to you soon.",
        duration: 5000,
        className: "bg-white border-orange-500 border-2 [&_*]:!text-gray-900",
        style: {
          background: '#ffffff',
          color: '#111827',
          borderColor: '#ea580c',
        },
        descriptionClassName: "!text-gray-800 !font-medium",
      });
      
      // Reset form
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        position: "",
        message: "",
      });
      setResumeFile(null);
      
      // Reset file input
      const fileInput = document.getElementById('resume') as HTMLInputElement;
      if (fileInput) {
        fileInput.value = '';
      }
    } catch (error) {
      console.error('Error submitting career application:', error);
      toast.error(error instanceof Error ? error.message : "Failed to submit application. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-16 bg-gradient-to-br from-orange-50 to-white" id="apply-for-role">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Header with Logo */}
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <img
                src={logoImage}
                alt="NetGains Technologies"
                width={804}
                height={354}
                className="h-16 w-auto object-contain"
              />
            </div>
            <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">
              Apply for a Role
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Join our team of dedicated professionals. Fill in your details below and we'll get back to you soon.
            </p>
          </div>

          {/* Application Form */}
          <div className="bg-white rounded-lg shadow-lg border border-orange-200 p-6 sm:p-8 md:p-10">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name and Email - Two columns on desktop */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Full Name */}
                <div className="space-y-2">
                  <Label htmlFor="fullName" className="text-gray-700">
                    Full Name <span className="text-orange-600">*</span>
                  </Label>
                  <Input
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    required
                    disabled={isSubmitting}
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-gray-700">
                    Email Address <span className="text-orange-600">*</span>
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your.email@example.com"
                    required
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              {/* Phone and Position - Two columns on desktop */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Phone */}
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-gray-700">
                    Phone Number <span className="text-orange-600">*</span>
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+91 xxxxxxxxxx"
                    required
                    disabled={isSubmitting}
                  />
                </div>

                {/* Position */}
                <div className="space-y-2">
                  <Label htmlFor="position" className="text-gray-700">
                    Role/Position Applying For <span className="text-orange-600">*</span>
                  </Label>
                  <select
                    id="position"
                    name="position"
                    value={formData.position}
                    onChange={handlePositionChange}
                    className="flex h-9 w-full rounded-md border border-input bg-input-background px-3 py-1 text-base transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                    required
                    disabled={isSubmitting}
                  >
                    <option value="">Select a position</option>
                    <option value="software-engineer">Software Engineer</option>
                    <option value="senior-software-engineer">Senior Software Engineer</option>
                    <option value="devops-engineer">DevOps Engineer</option>
                    <option value="system-administrator">System Administrator</option>
                    <option value="network-engineer">Network Engineer</option>
                    <option value="security-engineer">Security Engineer</option>
                    <option value="technical-support">Technical Support Specialist</option>
                    <option value="sales-executive">Sales Executive</option>
                    <option value="business-development">Business Development Manager</option>
                    <option value="product-manager">Product Manager</option>
                    <option value="ui-ux-designer">UI/UX Designer</option>
                    <option value="qa-engineer">QA Engineer</option>
                    <option value="internship">Internship</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              {/* Resume Upload */}
              <div className="space-y-2">
                <Label htmlFor="resume" className="text-gray-700">
                  Resume/CV <span className="text-orange-600">*</span>
                </Label>
                <div className="flex items-center gap-3">
                  <label
                    htmlFor="resume"
                    className="flex items-center gap-2 px-4 py-2 bg-orange-50 border border-orange-200 text-orange-700 rounded-md cursor-pointer hover:bg-orange-100 transition-colors"
                  >
                    <Upload className="w-4 h-4" />
                    Choose File
                  </label>
                  <Input
                    id="resume"
                    name="resume"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                    disabled={isSubmitting}
                  />
                  <span className="text-sm text-gray-600">
                    {resumeFile ? resumeFile.name : "No file chosen"}
                  </span>
                </div>
                <p className="text-xs text-gray-500">
                  Accepted formats: PDF, DOC, DOCX (Max 5MB)
                </p>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <Label htmlFor="message" className="text-gray-700">
                  Message/Notes (Optional)
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us why you'd like to join NetGains Technologies..."
                  rows={4}
                  disabled={isSubmitting}
                />
              </div>

              {/* Submit Button */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="submit"
                  className="flex-1 bg-orange-600 hover:bg-orange-700 text-white text-lg py-6"
                  disabled={isSubmitting}
                >
                  <Send className="w-5 h-5 mr-2" />
                  {isSubmitting ? "Submitting..." : "Submit Application"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
