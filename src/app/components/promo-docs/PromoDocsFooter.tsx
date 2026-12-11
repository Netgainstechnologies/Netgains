import { Mail, Twitter, Linkedin, Github, Book, Code } from "lucide-react";
import m3cLogo from "@/assets/b5951432dea905d47fabaed739ead6d4dc34bbb0.png";

export function PromoDocsFooter() {
  const footerLinks = {
    documentation: [
      { label: "Getting Started", href: "#" },
      { label: "API Reference", href: "#" },
      { label: "SDKs & Libraries", href: "#" },
      { label: "Webhooks", href: "#" },
      { label: "Code Examples", href: "#" }
    ],
    resources: [
      { label: "Use Cases", href: "#" },
      { label: "Integration Guides", href: "#" },
      { label: "Video Tutorials", href: "#" },
      { label: "Best Practices", href: "#" },
      { label: "Changelog", href: "#" }
    ],
    platform: [
      { label: "M3C.promo Home", href: "#" },
      { label: "M3C.quantum", href: "#" },
      { label: "Pricing", href: "#" },
      { label: "Status Page", href: "#" }
    ],
    support: [
      { label: "Help Center", href: "#" },
      { label: "Developer Support", href: "#" },
      { label: "Community Forum", href: "#" },
      { label: "Report Bug", href: "#" }
    ]
  };

  return (
    <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <img src={m3cLogo} alt="M3C" className="h-10 w-auto" />
                <span className="text-lg text-orange-500">.promo</span>
              </div>
              <p className="text-sm text-gray-400 mb-6">
                Developer documentation for M3C.promo promotional email platform.
              </p>
              <div className="flex gap-4">
                <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                  <Github className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Documentation Links */}
            <div>
              <h4 className="text-white mb-4 flex items-center gap-2">
                <Book className="w-4 h-4 text-orange-500" />
                Documentation
              </h4>
              <ul className="space-y-2 text-sm">
                {footerLinks.documentation.map((link, idx) => (
                  <li key={idx}>
                    <a href={link.href} className="text-gray-400 hover:text-orange-500 transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Links */}
            <div>
              <h4 className="text-white mb-4 flex items-center gap-2">
                <Code className="w-4 h-4 text-orange-500" />
                Resources
              </h4>
              <ul className="space-y-2 text-sm">
                {footerLinks.resources.map((link, idx) => (
                  <li key={idx}>
                    <a href={link.href} className="text-gray-400 hover:text-orange-500 transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Platform Links */}
            <div>
              <h4 className="text-white mb-4">Platform</h4>
              <ul className="space-y-2 text-sm">
                {footerLinks.platform.map((link, idx) => (
                  <li key={idx}>
                    <a href={link.href} className="text-gray-400 hover:text-orange-500 transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support Links */}
            <div>
              <h4 className="text-white mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                {footerLinks.support.map((link, idx) => (
                  <li key={idx}>
                    <a href={link.href} className="text-gray-400 hover:text-orange-500 transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
              <div>
                © 2025 NetGains FlexCloud. All rights reserved. Hosted in India with ❤️
              </div>
              <div className="flex gap-6">
                <a href="#" className="hover:text-orange-500 transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-orange-500 transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-orange-500 transition-colors">API Terms</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
