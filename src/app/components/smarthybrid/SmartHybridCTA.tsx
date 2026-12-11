import { useState } from "react";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export function SmartHybridCTA() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    employees: "",
    variant: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate form submission
    console.log("Form submitted:", formData);
    setSubmitted(true);
    
    toast.success("Demo request received!", {
      description: "We'll email you a calendar link within 1 business day."
    });
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (submitted) {
    return (
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <Card className="p-12 border-2 shadow-2xl text-center" style={{ borderColor: '#089949' }}>
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6" style={{ backgroundColor: 'rgba(8, 153, 73, 0.1)' }}>
                <CheckCircle2 className="w-10 h-10" style={{ color: '#089949' }} />
              </div>
              <h2 className="text-3xl mb-4 text-gray-900">Thank you!</h2>
              <p className="text-xl text-gray-600 mb-6">
                We received your demo request.
              </p>
              <div className="p-6 rounded-xl border mb-6" style={{ backgroundColor: 'rgba(8, 153, 73, 0.05)', borderColor: '#089949' }}>
                <p className="text-gray-700">
                  <span style={{ color: '#089949' }}>What's next:</span> We'll email you an invite and quick 
                  savings summary within one business day.
                </p>
              </div>
              <p className="text-gray-600">
                Want immediate help? Call <span style={{ color: '#089949' }}>+91 22 48966000</span>
              </p>
            </Card>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Badge style={{ backgroundColor: 'rgba(8, 153, 73, 0.1)', color: '#089949', borderColor: '#089949' }} className="border hover:bg-current mb-4">
              Get Started
            </Badge>
            <h2 className="text-4xl md:text-5xl mb-6">
              Ready to save on <span style={{ color: '#089949' }}>email licensing</span>?
            </h2>
            <p className="text-xl text-gray-600">
              Book a 15-minute demo and see how SmartHybrid works for your organization
            </p>
          </div>

          <Card className="p-8 md:p-10 border-2 shadow-2xl bg-white" style={{ borderColor: '#089949' }}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">
                    Name <span style={{ color: '#E42527' }}>*</span>
                  </Label>
                  <Input
                    id="name"
                    placeholder="Your full name"
                    required
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">
                    Work Email <span style={{ color: '#E42527' }}>*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@company.com"
                    required
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="company">Company</Label>
                  <Input
                    id="company"
                    placeholder="Your company name"
                    value={formData.company}
                    onChange={(e) => handleChange('company', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="employees">Number of Employees</Label>
                  <Select value={formData.employees} onValueChange={(value) => handleChange('employees', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-50">1-50</SelectItem>
                      <SelectItem value="51-200">51-200</SelectItem>
                      <SelectItem value="201-500">201-500</SelectItem>
                      <SelectItem value="501-1000">501-1000</SelectItem>
                      <SelectItem value="1000+">1000+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-3">
                <Label>Preferred Hybrid Variant</Label>
                <RadioGroup value={formData.variant} onValueChange={(value) => handleChange('variant', value)}>
                  <div className="flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer hover:shadow-md" style={{ backgroundColor: 'rgba(0, 96, 180, 0.05)', borderColor: 'rgba(0, 96, 180, 0.3)' }}>
                    <RadioGroupItem value="microsoft" id="microsoft" />
                    <Label htmlFor="microsoft" className="flex-1 cursor-pointer">
                      <span style={{ color: '#0060b4' }}>Microsoft 365</span>
                      <p className="text-sm text-gray-600 mt-1">Best for Outlook-first organizations</p>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer hover:shadow-md" style={{ backgroundColor: 'rgba(228, 37, 39, 0.05)', borderColor: 'rgba(228, 37, 39, 0.3)' }}>
                    <RadioGroupItem value="google" id="google" />
                    <Label htmlFor="google" className="flex-1 cursor-pointer">
                      <span style={{ color: '#E42527' }}>Google Workspace</span>
                      <p className="text-sm text-gray-600 mt-1">Best for collaboration-first teams</p>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 bg-gray-50 p-4 rounded-lg border-2 border-gray-200 hover:shadow-md transition-all cursor-pointer">
                    <RadioGroupItem value="unsure" id="unsure" />
                    <Label htmlFor="unsure" className="flex-1 cursor-pointer">
                      <span className="text-gray-900">Not sure yet</span>
                      <p className="text-sm text-gray-600 mt-1">Help me decide during the demo</p>
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <Button type="submit" size="lg" className="w-full text-white hover:shadow-lg" style={{ backgroundColor: '#089949' }}>
                Request Demo
              </Button>

              <p className="text-sm text-gray-500 text-center">
                We'll never share your data. We use this info only to prepare your demo.
              </p>
            </form>
          </Card>

          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Prefer to talk? Call us at <a href="tel:+912248966000" className="hover:underline" style={{ color: '#089949' }}>+91 22 48966000</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}