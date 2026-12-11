import { Header } from '../components/shared/Header';
import { Footer } from '../components/shared/Footer';
import { Breadcrumb } from '../components/shared/Breadcrumb';
import { ArticleContent } from '../components/blog-v2/ArticleContent';
import { BlogSidebar } from '../components/blog-v2/BlogSidebar';

interface BlogArticlePageProps {
  onNavigate?: (page: string) => void;
}

export function BlogArticlePage({ onNavigate }: BlogArticlePageProps) {
  // Article data
  const articleData = {
    title: "The Ultimate Guide to Enterprise Email Security in 2025",
    date: "December 28, 2024",
    author: "NetGains Team",
    authorLink: "#",
    readingTime: "8 mins read",
    featuredImage: "https://images.unsplash.com/photo-1563986768609-322da13575f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5JTIwZW1haWx8ZW58MXx8fHwxNzY3MTcwMjAwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Security",
    categories: ["Security", "Best Practices", "Enterprise"],
    tags: ["email-security", "cybersecurity", "enterprise", "compliance", "data-protection", "phishing"],
    authorBio: "The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.",
    authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
  };

  // Popular posts for sidebar
  const popularPosts = [
    {
      title: "10 Email Deliverability Best Practices for High Volume Senders",
      onClick: () => console.log('Navigate to post 1'),
    },
    {
      title: "GDPR Compliance: Essential Email Archiving Requirements",
      onClick: () => console.log('Navigate to post 2'),
    },
    {
      title: "Migrating to Cloud Email: A Step-by-Step Checklist",
      onClick: () => console.log('Navigate to post 3'),
    },
    {
      title: "Understanding DLP: Data Loss Prevention for Email",
      onClick: () => console.log('Navigate to post 4'),
    },
    {
      title: "How to Choose Between Microsoft 365 and Google Workspace",
      onClick: () => console.log('Navigate to post 5'),
    },
  ];

  // Blog articles for search (sample data - this would come from a shared source in production)
  const blogArticles = [
    { id: 'email-infrastructure-guide', title: 'Building Enterprise Email Infrastructure: A Complete Guide' },
    { id: 'email-security-guide', title: 'The Ultimate Guide to Enterprise Email Security in 2025' },
    { id: 'deliverability-best-practices', title: '10 Email Deliverability Best Practices for High Volume Senders' },
    { id: 'gdpr-compliance', title: 'GDPR Compliance: Essential Email Archiving Requirements' },
    { id: 'cloud-migration', title: 'Migrating to Cloud Email: A Step-by-Step Checklist' },
  ];

  // Navigation
  const prevPost = {
    title: "5 Common Email Security Mistakes and How to Avoid Them",
    onClick: () => console.log('Navigate to previous post'),
  };

  const nextPost = {
    title: "Building a Resilient Email Infrastructure for Growing Businesses",
    onClick: () => console.log('Navigate to next post'),
  };

  // Article content
  const articleContent = (
    <>
      <p>
        Email remains the primary attack vector for cybercriminals, with over 90% of cyber attacks beginning with a phishing email. As we enter 2025, enterprise organizations face increasingly sophisticated threats that require comprehensive security strategies beyond traditional spam filters.
      </p>

      <p>
        In this comprehensive guide, we'll explore the essential components of modern email security, from advanced threat protection to compliance requirements, helping your organization build a robust defense against evolving cyber threats.
      </p>

      <h2>Why Email Security Matters More Than Ever</h2>

      <p>
        The landscape of email-based threats has evolved dramatically. Today's attackers use AI-powered phishing campaigns, business email compromise (BEC), and sophisticated social engineering tactics that can bypass traditional security measures.
      </p>

      <p>
        According to recent industry research, the average cost of a successful email-based attack has reached $4.5 million, not including reputational damage and regulatory fines. For enterprise organizations handling sensitive customer data, the stakes have never been higher.
      </p>

      <h3>The Modern Threat Landscape</h3>

      <ul>
        <li><strong>Advanced Phishing:</strong> AI-generated emails that mimic legitimate communication with unprecedented accuracy</li>
        <li><strong>Ransomware Delivery:</strong> Malicious attachments and links that deploy encryption-based attacks</li>
        <li><strong>Business Email Compromise:</strong> Targeted attacks on executives and finance teams</li>
        <li><strong>Account Takeover:</strong> Credential theft leading to unauthorized access</li>
        <li><strong>Data Exfiltration:</strong> Insider threats and compromised accounts leaking sensitive information</li>
      </ul>

      <h2>Essential Components of Enterprise Email Security</h2>

      <p>
        Building comprehensive email security requires a multi-layered approach. Here are the critical components every enterprise should implement:
      </p>

      <h3>1. Advanced Threat Protection (ATP)</h3>

      <p>
        Modern ATP solutions go beyond signature-based detection, using machine learning and behavioral analysis to identify zero-day threats. Key features include:
      </p>

      <ul>
        <li>Real-time URL scanning and rewriting</li>
        <li>Safe attachment sandboxing</li>
        <li>Impersonation protection</li>
        <li>Behavioral analytics</li>
      </ul>

      <h3>2. Data Loss Prevention (DLP)</h3>

      <p>
        DLP policies prevent sensitive information from leaving your organization through email. Implementation should focus on:
      </p>

      <ol>
        <li>Identifying sensitive data types (PII, financial data, intellectual property)</li>
        <li>Creating automated classification rules</li>
        <li>Implementing encryption for sensitive communications</li>
        <li>Monitoring and auditing data flows</li>
      </ol>

      <blockquote>
        "The most effective email security strategies combine advanced technology with comprehensive user education. Technology alone cannot stop determined attackers—your employees are your first line of defense." - Chief Information Security Officer, Fortune 500 Company
      </blockquote>

      <h3>3. Email Authentication Protocols</h3>

      <p>
        Proper email authentication prevents spoofing and improves deliverability. Essential protocols include:
      </p>

      <ul>
        <li><strong>SPF (Sender Policy Framework):</strong> Specifies authorized sending servers</li>
        <li><strong>DKIM (DomainKeys Identified Mail):</strong> Cryptographic email signing</li>
        <li><strong>DMARC (Domain-based Message Authentication):</strong> Policy enforcement and reporting</li>
      </ul>

      <h2>Compliance and Regulatory Requirements</h2>

      <p>
        Enterprise email security must address various regulatory frameworks depending on your industry and geographic location:
      </p>

      <h3>Key Compliance Standards</h3>

      <ul>
        <li><strong>GDPR:</strong> European data protection requirements for email communications</li>
        <li><strong>HIPAA:</strong> Healthcare information security and privacy standards</li>
        <li><strong>SOC 2:</strong> Trust service criteria for service organizations</li>
        <li><strong>ISO 27001:</strong> Information security management systems</li>
      </ul>

      <p>
        Meeting these standards requires documented policies, regular audits, encrypted communications, and comprehensive email archiving solutions.
      </p>

      <h2>Best Practices for Implementation</h2>

      <p>
        Successfully implementing enterprise email security requires careful planning and execution:
      </p>

      <ol>
        <li><strong>Conduct a Security Audit:</strong> Assess current vulnerabilities and gaps</li>
        <li><strong>Develop Comprehensive Policies:</strong> Create clear acceptable use and security policies</li>
        <li><strong>Implement Multi-Factor Authentication:</strong> Add an extra layer of account protection</li>
        <li><strong>Deploy Email Filtering:</strong> Use AI-powered spam and malware detection</li>
        <li><strong>Enable Encryption:</strong> Protect sensitive communications in transit and at rest</li>
        <li><strong>Regular Security Training:</strong> Educate employees on recognizing threats</li>
        <li><strong>Monitor and Respond:</strong> Implement 24/7 security monitoring</li>
        <li><strong>Regular Testing:</strong> Conduct phishing simulations and security assessments</li>
      </ol>

      <h2>Choosing the Right Email Security Solution</h2>

      <p>
        When evaluating email security vendors, consider these critical factors:
      </p>

      <ul>
        <li>Threat detection accuracy and false positive rates</li>
        <li>Integration with existing email infrastructure</li>
        <li>Scalability for enterprise deployment</li>
        <li>Compliance certification and audit support</li>
        <li>24/7 security operations center (SOC) support</li>
        <li>Incident response capabilities</li>
        <li>Total cost of ownership</li>
      </ul>

      <h2>The Future of Email Security</h2>

      <p>
        As we look ahead, several emerging trends will shape enterprise email security:
      </p>

      <ul>
        <li><strong>AI and Machine Learning:</strong> More sophisticated threat detection and automated response</li>
        <li><strong>Zero Trust Architecture:</strong> Verify every email interaction, regardless of source</li>
        <li><strong>Integrated Security Platforms:</strong> Unified security across email, endpoints, and cloud</li>
        <li><strong>Privacy-Enhancing Technologies:</strong> Advanced encryption and secure communication methods</li>
      </ul>

      <h2>Conclusion</h2>

      <p>
        Enterprise email security in 2025 requires a comprehensive, multi-layered approach that combines advanced technology, proper authentication, compliance adherence, and ongoing user education. Organizations that invest in robust email security infrastructure protect not only their data and systems but also their reputation and customer trust.
      </p>

      <p>
        By implementing the strategies and best practices outlined in this guide, your organization can significantly reduce email-related security risks and maintain compliance with evolving regulatory requirements.
      </p>

      <p>
        <strong>Ready to strengthen your email security?</strong> Contact NetGains today to learn how our enterprise-grade email security solutions can protect your organization from evolving cyber threats.
      </p>
    </>
  );

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <Header onNavigate={onNavigate} />

      {/* Breadcrumb Navigation */}
      <Breadcrumb 
        items={[
          { label: "Resources", onClick: () => onNavigate?.('blog') },
          { label: "Blog", onClick: () => onNavigate?.('blog') },
          { label: articleData.title }
        ]}
        onNavigate={onNavigate}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Article (66%) */}
            <div className="lg:col-span-2">
              <ArticleContent
                title={articleData.title}
                date={articleData.date}
                author={articleData.author}
                authorLink={articleData.authorLink}
                readingTime={articleData.readingTime}
                featuredImage={articleData.featuredImage}
                category={articleData.category}
                categories={articleData.categories}
                tags={articleData.tags}
                content={articleContent}
                authorBio={articleData.authorBio}
                authorAvatar={articleData.authorAvatar}
                prevPost={prevPost}
                nextPost={nextPost}
              />
            </div>

            {/* Right Column - Sidebar (33%) */}
            <div className="lg:col-span-1">
              <BlogSidebar 
                popularPosts={popularPosts} 
                blogArticles={blogArticles}
                onNavigate={onNavigate}
              />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
