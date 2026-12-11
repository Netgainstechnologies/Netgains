import { Mail, Video, FileText, Cloud, Users, Shield, Smartphone, Sparkles } from "lucide-react";

const features = [
  {
    icon: Mail,
    title: "Gmail",
    description: "Professional email with custom domain and powerful AI-driven search",
  },
  {
    icon: Video,
    title: "Google Meet",
    description: "HD video meetings with up to 500 participants and live streaming",
  },
  {
    icon: FileText,
    title: "Docs, Sheets, Slides",
    description: "Real-time collaboration on documents, spreadsheets, and presentations",
  },
  {
    icon: Cloud,
    title: "Google Drive",
    description: "Secure cloud storage from 30GB to unlimited based on plan",
  },
  {
    icon: Users,
    title: "Google Chat",
    description: "Team messaging with spaces, direct messages, and integrations",
  },
  {
    icon: Shield,
    title: "Advanced Security",
    description: "2-step verification, endpoint management, and data loss prevention",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description: "Full-featured apps for iOS and Android with offline access",
  },
  {
    icon: Sparkles,
    title: "AI Features",
    description: "Smart Compose, grammar suggestions, and intelligent insights",
  },
];

export function GoogleWorkspaceFeatures() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white" id="features">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-12 lg:mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6 text-gray-900 leading-tight">
              Built for modern collaboration
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Google Workspace brings together everything your team needs — email, storage, 
              collaboration tools, and more — in one integrated platform.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="p-4 sm:p-5 md:p-6 rounded-xl border border-gray-200 bg-white hover:border-blue-300 hover:shadow-lg transition-all duration-150"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                  <feature.icon className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                </div>
                <h3 className="text-base sm:text-lg text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default GoogleWorkspaceFeatures;