import { Activity, Shield, HardDrive, ShieldAlert, Network, Cloud, Layers } from 'lucide-react';

export function PlatformServices() {
  const services = [
    {
      icon: Activity,
      name: 'Load Balancer',
      description: 'Intelligent traffic distribution across multiple servers with automatic failover and health monitoring.',
      color: 'blue',
      features: ['Layer 4 & Layer 7', 'SSL/TLS Termination', 'Auto-scaling'],
    },
    {
      icon: Shield,
      name: 'HA / DR Services',
      description: 'High availability and disaster recovery solutions ensuring business continuity with automated failover.',
      color: 'green',
      features: ['RPO < 15 min', 'RTO < 1 hour', 'Multi-region'],
    },
    {
      icon: HardDrive,
      name: 'Backup (Veeam)',
      description: 'Enterprise backup and recovery powered by Veeam with incremental backups and instant recovery.',
      color: 'purple',
      features: ['Instant Recovery', 'Incremental Backup', 'Ransomware Protection'],
    },
    {
      icon: ShieldAlert,
      name: 'Web Application Firewall',
      description: 'Advanced WAF protection against OWASP Top 10 threats, DDoS attacks, and zero-day exploits.',
      color: 'red',
      features: ['OWASP Top 10', 'DDoS Protection', 'Bot Management'],
    },
    {
      icon: Network,
      name: 'Network Firewall',
      description: 'Next-generation firewall with deep packet inspection, IDS/IPS, and advanced threat protection.',
      color: 'orange',
      features: ['IDS/IPS', 'Deep Inspection', 'Threat Intelligence'],
    },
    {
      icon: Cloud,
      name: 'Hybrid Cloud',
      description: 'Seamlessly integrate on-premises infrastructure with cloud resources for optimal flexibility.',
      color: 'cyan',
      features: ['On-Prem Integration', 'Cloud Bursting', 'Unified Management'],
    },
    {
      icon: Layers,
      name: 'Multicloud Managed Services',
      description: 'Comprehensive management across AWS, Azure, and GCP with unified monitoring and optimization.',
      color: 'indigo',
      features: ['AWS, Azure, GCP', 'Cost Optimization', '24/7 Monitoring'],
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full mb-4 font-semibold">
            Complete Platform
          </div>
          <h2 className="mb-6 text-gray-900">
            Comprehensive Services on FlexCloud
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Every FlexCloud deployment includes a full suite of enterprise infrastructure services, 
            fully managed and optimized for your business needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-6 border border-gray-200 hover:border-indigo-300 hover:shadow-lg transition-all group"
              >
                {/* Icon & Title */}
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-12 h-12 bg-${service.color}-100 rounded-lg flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-6 h-6 text-${service.color}-600`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {service.name}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  {service.description}
                </p>

                {/* Features List */}
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium"
                    >
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}