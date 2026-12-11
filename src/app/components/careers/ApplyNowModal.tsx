"use client";

import { useState } from "react";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle 
} from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "../ui/select";
import { Button } from "../ui/button";
import { Upload, Send } from "lucide-react";
import { toast } from "sonner";

interface ApplyNowModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ApplyNowModal({ open, onOpenChange }: ApplyNowModalProps) {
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

  const handlePositionChange = (value: string) => {
    setFormData(prev => ({ ...prev, position: value }));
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

    // Simulate form submission (replace with actual API call)
    try {
      // In a real application, you would send this data to your backend
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log("Application submitted:", {
        ...formData,
        resume: resumeFile.name,
      });

      toast.success("Application submitted successfully! We'll be in touch soon.");
      
      // Reset form
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        position: "",
        message: "",
      });
      setResumeFile(null);
      
      // Close modal
      onOpenChange(false);
    } catch (error) {
      toast.error("Failed to submit application. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl w-[calc(100%-2rem)] sm:w-[calc(100%-4rem)] max-h-[85vh] md:max-h-[90vh] flex flex-col p-0 gap-0 overflow-hidden">
        <div className="px-6 sm:px-8 md:px-10 pt-6 pb-4 pr-12 sm:pr-14 md:pr-16 border-b border-gray-200 flex-shrink-0">
          <DialogHeader>
            <DialogTitle className="text-2xl text-orange-600 pr-2">
              Apply to NetGains Technologies
            </DialogTitle>
            <DialogDescription className="pr-2">
              Join our team of dedicated professionals. Fill in your details below and we'll get back to you soon.
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="overflow-y-auto px-6 sm:px-8 md:px-10 py-6 flex-1 min-h-0">
          <form onSubmit={handleSubmit} className="space-y-6" id="apply-form">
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
                  placeholder="+91 98765 43210"
                  required
                  disabled={isSubmitting}
                />
              </div>

              {/* Position */}
              <div className="space-y-2">
                <Label htmlFor="position" className="text-gray-700">
                  Role/Position Applying For <span className="text-orange-600">*</span>
                </Label>
                <Select
                  value={formData.position}
                  onValueChange={handlePositionChange}
                  disabled={isSubmitting}
                  required
                >
                  <SelectTrigger id="position">
                    <SelectValue placeholder="Select a position" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="software-engineer">Software Engineer</SelectItem>
                    <SelectItem value="senior-software-engineer">Senior Software Engineer</SelectItem>
                    <SelectItem value="devops-engineer">DevOps Engineer</SelectItem>
                    <SelectItem value="system-administrator">System Administrator</SelectItem>
                    <SelectItem value="network-engineer">Network Engineer</SelectItem>
                    <SelectItem value="security-engineer">Security Engineer</SelectItem>
                    <SelectItem value="technical-support">Technical Support Specialist</SelectItem>
                    <SelectItem value="sales-executive">Sales Executive</SelectItem>
                    <SelectItem value="business-development">Business Development Manager</SelectItem>
                    <SelectItem value="product-manager">Product Manager</SelectItem>
                    <SelectItem value="ui-ux-designer">UI/UX Designer</SelectItem>
                    <SelectItem value="qa-engineer">QA Engineer</SelectItem>
                    <SelectItem value="internship">Internship</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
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
                className="flex-1 bg-orange-600 hover:bg-orange-700 text-white"
                disabled={isSubmitting}
              >
                <Send className="w-4 h-4 mr-2" />
                {isSubmitting ? "Submitting..." : "Submit Application"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={isSubmitting}
                className="border-orange-600 text-orange-600 hover:bg-orange-50"
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}