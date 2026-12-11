import { Mail, Phone, MapPin } from "lucide-react";

export function EmailArchitectureFooter() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-2">
              <h3 className="text-white text-xl mb-4">NetGains Email Infrastructure</h3>
              <p className="text-gray-400 mb-6">
                Enterprise-grade email delivery infrastructure built on industry-standard traffic segregation principles. 
                Fast, reliable, and optimized for every email type.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-blue-400" />
                  <div className="space-y-1">
                    <a href="mailto:support@netgainstechnologies.com" className="hover:text-white transition-colors block">
                      support@netgainstechnologies.com
                    </a>
                    <a href="mailto:sales@netgainstechnologies.com" className="hover:text-white transition-colors block">
                      sales@netgainstechnologies.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-blue-400" />
                  <div className="space-y-1">
                    <div>
                      <span className="text-gray-400 text-sm">Sales: </span>
                      <a href="tel:+912248966000" className="hover:text-white transition-colors">
                        +91 22 4896 6000
                      </a>
                    </div>
                    <div>
                      <span className="text-gray-400 text-sm">Office: </span>
                      <a href="tel:+912248966000" className="hover:text-white transition-colors">
                        +91 22 4896 6000
                      </a>
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                  <span>
                    NetGains Technologies Pvt. Ltd.<br />
                    507, Star Plaza, Chinchpada, <br />
                    M.G. Road, Borivali East,<br />
                    Mumbai – 400066, Maharashtra, India
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-white mb-4">Email Services</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">Business Email</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Microsoft 365</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Google Workspace</a></li>
                <li><a href="#" className="hover:text-white transition-colors">OfficeConnect</a></li>
                <li><a href="#" className="hover:text-white transition-colors">SmartHybrid</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white mb-4">Platforms</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">M3C.quantum</a></li>
                <li><a href="#" className="hover:text-white transition-colors">M3C.promo</a></li>
                <li><a href="#" className="hover:text-white transition-colors">SpamFence</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Architecture</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API Documentation</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 NetGains. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}