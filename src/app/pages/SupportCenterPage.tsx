import { Header } from "../components/shared/Header";
import { Footer } from "../components/shared/Footer";
import { ArrowLeft, Phone, Mail, MessageSquare, Clock, MapPin, CheckCircle2, Shield, Users, Zap } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Breadcrumb } from '../components/shared/Breadcrumb';
import { MobileScrollWrapper } from '../components/shared/MobileScrollWrapper';

interface SupportCenterPageProps {
  onNavigate?: (page: string) => void;
}

export function SupportCenterPage({ onNavigate }: SupportCenterPageProps) {
  const supportChannels = [
    {
      title: "24×7 Phone Support",
      icon: Phone,
      color: "blue",
      description: "Speak directly with our technical support team",
      action: "Call: +91 22 4896 6000"
    },
    {
      title: "Email Support",
      icon: Mail,
      color: "green",
      description: "Send us your queries and get responses within 24 hours",
      action: "Email: sales@netgainstechnologies.com"
    },
    {
      title: "Live Chat",
      icon: MessageSquare,
      color: "orange",
      description: "Chat with our AI assistant or connect with a human agent",
      action: "Start Chat"
    },
    {
      title: "Schedule a Call",
      icon: Clock,
      color: "purple",
      description: "Book a dedicated support session with our experts",
      action: "Schedule Now"
    }
  ];

  return (
    <MobileScrollWrapper
      header={<Header onNavigate={onNavigate} />}
    >
      <div className="min-h-screen bg-white flex flex-col">
        {/* Breadcrumb Navigation */}
        <Breadcrumb 
          items={[
            { label: "Home", onClick: () => onNavigate?.('landing') },
            { label: "Support Center" }
          ]}
          onNavigate={onNavigate}
        />
        
        <main className="flex-1">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20">
            <div className="max-w-6xl mx-auto">
              
              <div className="text-center mb-10 sm:mb-12">
                <h1 className="text-4xl sm:text-5xl mb-4 text-gray-900">NetGains Support Center</h1>
                <p className="text-lg sm:text-xl text-gray-600 mb-6 max-w-3xl mx-auto leading-relaxed">
                  Enterprise-grade support designed to keep your business running smoothly with minimal downtime
                </p>
                <div className="flex items-center justify-center gap-2 text-green-600">
                  <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></div>
                  <span className="font-medium">Available 24×7 for Enterprise Customers</span>
                </div>
              </div>

              {/* NEW: Comprehensive support overview */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 sm:p-8 md:p-10 mb-10 sm:mb-12 border border-blue-200 shadow-sm">
                <h2 className="text-2xl sm:text-3xl text-gray-900 mb-6 text-center">
                  Comprehensive Technical Support for Mission-Critical Systems
                </h2>
                <div className="space-y-4 text-base text-gray-700 leading-relaxed">
                  <p>
                    At NetGains, we understand that your cloud infrastructure is critical to business operations. Downtime means lost revenue, frustrated customers, and operational chaos. That's why our support organization is built around one core principle: rapid resolution of issues with minimal business impact. Our support team consists of experienced cloud engineers, security specialists, and infrastructure experts who have deep knowledge of our products and proven track records in enterprise environments.
                  </p>
                  <p>
                    Unlike generic cloud support that routes you through multiple tiers of offshore call centers, NetGains support connects you directly with India-based technical experts who understand your business context, speak your language, and have the authority to escalate issues immediately. We maintain comprehensive documentation, detailed runbooks, and direct access to our engineering teams to ensure even complex issues are resolved efficiently.
                  </p>
                  <p>
                    Our support model is designed around your business needs. For enterprise customers running mission-critical workloads, we provide 24/7 emergency support with guaranteed response times. For growing businesses, we offer business-hours support with proactive monitoring and monthly health checks. Every support interaction is tracked, documented, and followed up to ensure your issues don't just get closed — they get permanently resolved.
                  </p>
                </div>
              </div>

              {/* Support Channels */}
              <div className="mb-10 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl text-gray-900 mb-6 text-center">
                  Multiple Ways to Get Help
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {supportChannels.map((channel) => {
                    const Icon = channel.icon;
                    const colorClasses = {
                      blue: "bg-blue-50 border-blue-200 text-blue-600 hover:bg-blue-100",
                      green: "bg-green-50 border-green-200 text-green-600 hover:bg-green-100",
                      orange: "bg-orange-50 border-orange-200 text-orange-600 hover:bg-orange-100",
                      purple: "bg-purple-50 border-purple-200 text-purple-600 hover:bg-purple-100"
                    };
                    
                    return (
                      <Card key={channel.title} className={`border-2 transition-all cursor-pointer ${colorClasses[channel.color as keyof typeof colorClasses].split(' ').slice(1, 3).join(' ')} ${colorClasses[channel.color as keyof typeof colorClasses].split(' ')[3]}`}>
                        <CardContent className="pt-6">
                          <div className={`w-12 h-12 rounded-lg ${colorClasses[channel.color as keyof typeof colorClasses].split(' ')[0]} flex items-center justify-center mb-4`}>
                            <Icon className={`w-6 h-6 ${colorClasses[channel.color as keyof typeof colorClasses].split(' ')[2]}`} />
                          </div>
                          <h3 className="text-xl mb-2">{channel.title}</h3>
                          <p className="text-gray-600 mb-4">{channel.description}</p>
                          <p className={`font-semibold ${colorClasses[channel.color as keyof typeof colorClasses].split(' ')[2]}`}>
                            {channel.action}
                          </p>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>

              {/* NEW: Support tiers and SLAs */}
              <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 sm:p-8 mb-10 shadow-sm">
                <h2 className="text-2xl sm:text-3xl text-gray-900 mb-6 text-center">
                  Support Tiers & Service Level Agreements
                </h2>
                <div className="grid sm:grid-cols-3 gap-6 mb-8">
                  <div className="border border-gray-200 rounded-xl p-6 hover:border-blue-400 hover:shadow-md transition-all">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Standard Support</h3>
                    <div className="space-y-3 text-sm text-gray-700">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>Business hours support (9 AM - 6 PM IST)</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>Email & chat support channels</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>4-hour response time for critical issues</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>Access to knowledge base & documentation</span>
                      </div>
                    </div>
                  </div>

                  <div className="border-2 border-blue-400 rounded-xl p-6 bg-blue-50 shadow-md">
                    <div className="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full w-fit mb-3">
                      MOST POPULAR
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Premium Support</h3>
                    <div className="space-y-3 text-sm text-gray-700">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span>Extended hours support (7 AM - 11 PM IST)</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span>Phone, email & priority chat support</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span>1-hour response time for critical issues</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span>Monthly health checks & optimization reviews</span>
                      </div>
                    </div>
                  </div>

                  <div className="border border-gray-200 rounded-xl p-6 hover:border-purple-400 hover:shadow-md transition-all">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Enterprise Support</h3>
                    <div className="space-y-3 text-sm text-gray-700">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                        <span>24/7/365 emergency support hotline</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                        <span>All channels + dedicated account manager</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                        <span>15-minute response time guarantee</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                        <span>Proactive monitoring & quarterly business reviews</span>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-gray-600 text-center">
                  Response times are calculated during support hours. Critical issues include service outages and data loss scenarios.
                </p>
              </div>

              {/* NEW: What makes our support different */}
              <div className="mb-10">
                <h2 className="text-2xl sm:text-3xl text-gray-900 mb-6 text-center">
                  What Makes NetGains Support Different
                </h2>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Shield className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                          India-Based Technical Expertise
                        </h3>
                        <p className="text-gray-700 leading-relaxed">
                          All support engineers are based in India and undergo rigorous training on NetGains products, cloud architecture, and security best practices. They understand local regulatory requirements, business contexts, and can communicate effectively in English and regional languages. No offshore call centers, no language barriers, no time zone frustrations.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Users className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                          Direct Access to Product Engineers
                        </h3>
                        <p className="text-gray-700 leading-relaxed">
                          Complex issues get escalated directly to the engineers who built the product. Our support team works in the same office as our development team, enabling real-time collaboration, faster root cause analysis, and permanent fixes rather than temporary workarounds. When needed, you can schedule calls with our product architects.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Zap className="w-6 h-6 text-purple-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                          Proactive Monitoring & Prevention
                        </h3>
                        <p className="text-gray-700 leading-relaxed">
                          Premium and Enterprise customers receive proactive monitoring where we identify and resolve potential issues before they impact your business. Our team monitors resource utilization, security alerts, performance metrics, and sends optimization recommendations to prevent future problems.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Clock className="w-6 h-6 text-orange-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                          Transparent SLA Tracking
                        </h3>
                        <p className="text-gray-700 leading-relaxed">
                          Every support ticket is tracked with real-time SLA countdown timers. You can see exactly when you'll receive your first response, when engineers are working on your issue, and historical performance metrics. We publish monthly SLA achievement reports to hold ourselves accountable.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* India-Based Support Card */}
              <Card className="border-2 border-gray-200 mb-8">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-xl mb-3 text-gray-900">Compliance-First India-Based Support</h3>
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        All our support teams operate from India, ensuring full compliance with local data protection regulations including GDPR applicability and RBI guidelines. Your support interactions, ticket data, and any diagnostic information shared during troubleshooting remain within Indian jurisdiction. We provide support in English, Hindi, and other regional languages during business hours, making it easier for your team to communicate technical issues clearly.
                      </p>
                      <div className="space-y-2 text-gray-700">
                        <p>
                          <strong className="text-gray-900">Business Hours Support:</strong> Monday - Saturday, 9:00 AM - 6:00 PM IST
                        </p>
                        <p>
                          <strong className="text-gray-900">Extended Hours (Premium):</strong> Monday - Saturday, 7:00 AM - 11:00 PM IST
                        </p>
                        <p>
                          <strong className="text-gray-900">24/7 Emergency Support:</strong> Available for Enterprise customers with mission-critical workloads
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <div className="bg-gray-50 border-2 border-gray-200 rounded-2xl p-8 text-center">
                <h2 className="text-2xl sm:text-3xl text-gray-900 mb-4">
                  Need Help? We're Here for You
                </h2>
                <p className="text-base text-gray-600 mb-6 max-w-2xl mx-auto leading-relaxed">
                  Whether you're experiencing a technical issue, need guidance on best practices, or want to optimize your infrastructure, our support team is ready to help. Contact us through any channel that's most convenient for you.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg"
                    onClick={() => onNavigate?.('contact')}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    Contact Support
                  </Button>
                  <Button 
                    size="lg"
                    variant="outline"
                    onClick={() => onNavigate?.('home')}
                    className="border-blue-600 text-blue-600 hover:bg-blue-50"
                  >
                    Return to Home
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </main>
        
        <Footer onNavigate={onNavigate} />
      </div>
    </MobileScrollWrapper>
  );
}