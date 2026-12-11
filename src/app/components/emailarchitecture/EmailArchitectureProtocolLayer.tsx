import { Mail, Smartphone, Globe, Cloud, CheckCircle2 } from "lucide-react";

export function EmailArchitectureProtocolLayer() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 bg-white text-[#0060b4] px-6 py-3 rounded-full border border-[#0060b4]/20 mb-6 shadow-lg">
              <Globe className="w-5 h-5" />
              <span>Protocol Layer</span>
            </div>
            <h2 className="text-4xl md:text-5xl mb-6 text-gray-900">
              Multi-Protocol Access
              <span className="block text-[#0060b4]">For Business Email</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our protocol layer supports all modern email access methods, ensuring compatibility 
              with every email client and device.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* IMAP */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#0060b4]/20 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-[#0060b4] rounded-xl flex items-center justify-center mb-6">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl mb-4 text-[#0060b4]">IMAP</h3>
              <p className="text-gray-600 mb-6">
                Internet Message Access Protocol for synchronized email access across multiple devices.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Real-time sync across all devices</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Server-side folder management</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Secure IMAP over SSL/TLS</span>
                </li>
              </ul>
            </div>

            {/* POP3 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#0060b4]/20 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-[#0060b4] rounded-xl flex items-center justify-center mb-6">
                <Smartphone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl mb-4 text-[#0060b4]">POP3</h3>
              <p className="text-gray-600 mb-6">
                Post Office Protocol for offline email access and local storage management.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Download emails for offline access</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Reduced server storage usage</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Legacy client compatibility</span>
                </li>
              </ul>
            </div>

            {/* SMTP */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#0060b4]/20 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-[#0060b4] rounded-xl flex items-center justify-center mb-6">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl mb-4 text-[#0060b4]">SMTP</h3>
              <p className="text-gray-600 mb-6">
                Simple Mail Transfer Protocol with authentication for secure email sending.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Authenticated SMTP submission</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">TLS encryption for security</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Rate limiting & spam protection</span>
                </li>
              </ul>
            </div>

            {/* MAPI */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#0060b4]/20 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-[#0060b4] rounded-xl flex items-center justify-center mb-6">
                <Cloud className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl mb-4 text-[#0060b4]">MAPI</h3>
              <p className="text-gray-600 mb-6">
                Messaging Application Programming Interface for Microsoft Outlook integration.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Native Outlook connectivity</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Calendar & contacts sync</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Rich collaboration features</span>
                </li>
              </ul>
            </div>

            {/* EWS */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#0060b4]/20 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-[#0060b4] rounded-xl flex items-center justify-center mb-6">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl mb-4 text-[#0060b4]">EWS</h3>
              <p className="text-gray-600 mb-6">
                Exchange Web Services for modern application integration and automation.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">RESTful API access</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Programmatic mailbox access</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Enterprise app integration</span>
                </li>
              </ul>
            </div>

            {/* WebMail */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#0060b4]/20 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-[#0060b4] rounded-xl flex items-center justify-center mb-6">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl mb-4 text-[#0060b4]">WebMail</h3>
              <p className="text-gray-600 mb-6">
                Browser-based email access with modern responsive interface.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">No software installation required</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Mobile-responsive design</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-700">Access from any device</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Summary */}
          <div className="mt-16 bg-[#E6F2FF] rounded-3xl p-12 text-center border border-[#0060b4]/20">
            <h3 className="text-3xl mb-6 text-[#0060b4]">Universal Compatibility</h3>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Whether your team uses Outlook, Thunderbird, Apple Mail, or mobile apps — 
              our protocol layer ensures seamless connectivity and optimal performance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}