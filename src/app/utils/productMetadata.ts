export interface ProductMetadata {
  id: string;
  name: string;
  displayName: string;
  description: string;
  seoDescription: string;
  pageRoute: string;
  category?: string;
}

export const productMetadata: Record<string, ProductMetadata> = {
  officeconnect: {
    id: "officeconnect",
    name: "OfficeConnect",
    displayName: "OfficeConnect",
    description: "Enterprise cloud collaboration platform combining email, calendar, and productivity tools for modern businesses.",
    seoDescription: "Connect with us about OfficeConnect - your complete enterprise collaboration solution with email, calendar, and cloud productivity.",
    pageRoute: "officeconnect",
  },
  smarthybrid: {
    id: "smarthybrid",
    name: "SmartHybrid",
    displayName: "SmartHybrid",
    description: "Intelligent hybrid email solution seamlessly integrating cloud and on-premise infrastructure for maximum flexibility.",
    seoDescription: "Get in touch about SmartHybrid - the intelligent email solution that bridges cloud and on-premise systems.",
    pageRoute: "smarthybrid",
  },
  m3c: {
    id: "m3c",
    name: "M3C Quantum",
    displayName: "M3C Quantum",
    description: "Enterprise transactional email platform delivering 99.99% uptime SLA with real-time webhooks and powerful APIs.",
    seoDescription: "Contact us about M3C Quantum - reliable transactional email delivery at scale with DPDPA-ready infrastructure.",
    pageRoute: "m3c",
  },
  microsoft365v2: {
    id: "microsoft365v2",
    name: "Microsoft 365",
    displayName: "Microsoft 365",
    description: "Complete Microsoft 365 suite with Exchange Online, Teams, Office apps, and enterprise security managed by NetGains.",
    seoDescription: "Reach out about Microsoft 365 - premium productivity suite with local Indian support and enterprise-grade security.",
    pageRoute: "microsoft365",
  },
  microsoft365: {
    id: "microsoft365",
    name: "Microsoft 365",
    displayName: "Microsoft 365",
    category: "email-collaboration",
    description: "Complete Microsoft 365 suite with Exchange Online, Teams, Office apps, and enterprise security managed by NetGains.",
    seoDescription: "Learn more about Microsoft 365 - premium productivity suite with local Indian support and enterprise-grade security.",
    pageRoute: "microsoft365",
  },
  googleworkspace: {
    id: "googleworkspace",
    name: "Google Workspace",
    displayName: "Google Workspace",
    description: "Complete Google Workspace solution with Gmail, Drive, Meet, and collaboration tools for businesses of all sizes.",
    seoDescription: "Contact us about Google Workspace - professional email and collaboration tools powered by Google Cloud.",
    pageRoute: "googleworkspace",
  },
  spamfence: {
    id: "spamfence",
    name: "SpamFence",
    displayName: "SpamFence",
    description: "Advanced email security solution protecting your business from spam, phishing, malware, and email-borne threats.",
    seoDescription: "Get SpamFence protection - advanced email security defending against spam, phishing, and malware attacks.",
    pageRoute: "spamfence",
  },
  dlp: {
    id: "dlp",
    name: "Data Loss Prevention",
    displayName: "Data Loss Prevention",
    description: "Comprehensive data protection solution preventing unauthorized data leaks and ensuring regulatory compliance.",
    seoDescription: "Secure your business with Data Loss Prevention - comprehensive protection against data leaks and compliance risks.",
    pageRoute: "dlp",
  },
  esigner: {
    id: "esigner",
    name: "eSigner.NET",
    displayName: "eSigner.NET",
    description: "Enterprise digital contract signing and delivery platform with 60,000+ contracts per hour capacity and Class III certificate support.",
    seoDescription: "Contact us about eSigner.NET - secure digital contract signing with enterprise-grade encryption and high-volume delivery.",
    pageRoute: "esigner",
  },
  promo: {
    id: "promo",
    name: "Promo",
    displayName: "Special Offers",
    description: "Exclusive promotional offers and special packages for NetGains enterprise solutions.",
    seoDescription: "Explore our special offers and promotional packages for enterprise cloud solutions.",
    pageRoute: "promo",
  },
  trove: {
    id: "trove",
    name: "Trove",
    displayName: "Trove",
    description: "Enterprise data management and collaboration platform for secure storage, organization, and sharing of business data.",
    seoDescription: "Contact us about Trove - enterprise data management solution for secure collaboration and intelligent data organization.",
    pageRoute: "trove",
  },
  troveofficeconnect: {
    id: "troveofficeconnect",
    name: "Trove.OfficeConnect",
    displayName: "Trove.OfficeConnect",
    description: "Enterprise email archiving solution for Microsoft 365 with intelligent automated archiving, compliance management, and cost optimization.",
    seoDescription: "Contact us about Trove.OfficeConnect - enterprise email archiving for Microsoft 365 with compliance and cost optimization.",
    pageRoute: "troveofficeconnect",
  },
  dnssync: {
    id: "dnssync",
    name: "DNSSync",
    displayName: "DNSSync",
    description: "Enterprise-grade DNS orchestration platform with multi-provider synchronization across AWS Route53, Cloudflare, Google DNS, and Azure.",
    seoDescription: "Contact us about DNSSync - eliminate DNS downtime with multi-provider DNS management and 99.99% uptime SLA.",
    pageRoute: "dnssync",
  },
  flexcloud: {
    id: "flexcloud",
    name: "FlexCloud",
    displayName: "FlexCloud Platform",
    description: "Fully managed private cloud infrastructure with integrated load balancing, HA/DR, enterprise security, and multicloud management.",
    seoDescription: "Contact us about FlexCloud Platform - fully managed enterprise infrastructure with 99.99% uptime SLA and white-glove support.",
    pageRoute: "flexcloud",
  },
  wafence: {
    id: "wafence",
    name: "WAFence",
    displayName: "WAFence",
    description: "Enterprise web application firewall protecting your applications from OWASP Top 10 threats, DDoS attacks, and malicious traffic.",
    seoDescription: "Contact us about WAFence - enterprise-grade web application firewall with real-time threat protection and compliance support.",
    pageRoute: "wafence",
  },
};

export function getProductMetadata(productId?: string): ProductMetadata | null {
  if (!productId) return null;
  return productMetadata[productId.toLowerCase()] || null;
}

export function getProductDisplayName(productId?: string): string {
  const metadata = getProductMetadata(productId);
  return metadata ? metadata.displayName : "NetGains Products";
}