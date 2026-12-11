import { Mail, Users, FileText, Video, Cloud, Shield, Smartphone, BarChart } from "lucide-react";
import { FeatureCard } from "../shared/FeatureCard";
import { SectionHeader } from "../shared/SectionHeader";

const features = [
  {
    icon: Mail,
    title: "Exchange Online",
    description: "50GB mailbox with custom domain email, calendar, and contacts",
  },
  {
    icon: Users,
    title: "Microsoft Teams",
    description: "Chat, meetings, calling, and collaboration in one place",
  },
  {
    icon: FileText,
    title: "Office Apps",
    description: "Desktop and web versions of Word, Excel, PowerPoint, and more",
  },
  {
    icon: Cloud,
    title: "OneDrive Storage",
    description: "1TB of cloud storage per user with file sharing and sync",
  },
  {
    icon: Video,
    title: "Video Conferencing",
    description: "HD video meetings with up to 300 participants",
  },
  {
    icon: Shield,
    title: "Advanced Security",
    description: "Built-in threat protection, data loss prevention, and encryption",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description: "Full-featured apps for iOS and Android devices",
  },
  {
    icon: BarChart,
    title: "Admin Controls",
    description: "Centralized management and reporting dashboard",
  },
];

export function Microsoft365Features() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white overflow-hidden" id="features">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            title="Everything your business needs"
            subtitle="Microsoft 365 provides all the tools your team needs to collaborate, communicate, and get work done from anywhere."
          />
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6 lg:gap-7">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                accentColor="#0060b4"
                borderColor="#e5e7eb"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}