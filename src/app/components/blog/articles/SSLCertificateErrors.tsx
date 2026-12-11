import { Code, AlertTriangle, CheckCircle, Shield, Terminal, Lock } from 'lucide-react';

interface SSLCertificateErrorsProps {
  onBack?: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
  hasNext?: boolean;
  hasPrevious?: boolean;
  nextTitle?: string;
  previousTitle?: string;
  nextExcerpt?: string;
  previousExcerpt?: string;
}

export function SSLCertificateErrors({ onBack, onNext, onPrevious, hasNext, hasPrevious, nextTitle, previousTitle, nextExcerpt, previousExcerpt }: SSLCertificateErrorsProps) {
  // For V2 blog system, render ONLY content (no BlogLayout wrapper)
  // The V2 ArticleContent component provides its own article structure
  return (
    <>
      <style>{`
        /* Manrope font import */
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;700&display=swap');
        
        /* Apply ONLY to this blog's all text content */
        #ssl-cert-errors-content p,
        #ssl-cert-errors-content li,
        #ssl-cert-errors-content span:not(.text-lg):not(.text-xl):not(.text-2xl):not(.text-4xl):not(.text-5xl),
        #ssl-cert-errors-content div {
          font-family: 'Manrope', sans-serif !important;
          font-size: 16px !important;
          font-weight: 400 !important;
          color: #111827 !important;
          line-height: 160% !important;
        }
        
        /* Exclude code blocks from dark text color - keep them light on dark background */
        #ssl-cert-errors-content .bg-gray-900,
        #ssl-cert-errors-content .bg-gray-900 code,
        #ssl-cert-errors-content .bg-gray-900 * {
          color: #f3f4f6 !important;
        }
        
        /* Main section headings */
        #ssl-cert-errors-content h1,
        #ssl-cert-errors-content h2 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 1.5rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.3 !important;
        }
        
        /* Make subheadings bold */
        #ssl-cert-errors-content h3,
        #ssl-cert-errors-content h4 {
          font-weight: 700 !important;
        }
        
        /* Drop cap for first paragraph's first letter */
        #ssl-cert-errors-content .first-paragraph::first-letter {
          font-size: 2.8rem;
          font-weight: 700;
          float: left;
          margin-right: 0.5rem;
          line-height: 1;
          color: #111827;
          font-family: 'Manrope', sans-serif;
        }
      `}</style>
      
      <div id="ssl-cert-errors-content">

        {/* Introduction */}
        <div className="mb-8">
          <p className="text-lg leading-relaxed mb-4 first-paragraph">
            <strong>SSL certificate errors</strong> are among the most common issues developers encounter when making HTTPS requests in .NET applications. These errors usually occur when certificate validation fails due to <strong>trust issues, expired certificates, hostname mismatches, or incomplete certificate chains.</strong>
          </p>

          <p className="text-lg leading-relaxed">
            Understanding how <strong>SSL/TLS validation works</strong> — and fixing problems correctly instead of bypassing security — is essential for building secure production systems. This guide explains how to <strong>diagnose, debug, and properly resolve SSL certificate problems</strong> in modern .NET applications.
          </p>
        </div>

        {/* Table of Contents */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Table of Contents</h2>
          <ol className="space-y-2 text-gray-700">
            <li className="flex gap-2">
              <span className="font-medium">1.</span>
              <a 
                href="#understanding-ssl" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('understanding-ssl')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Understanding SSL Certificate Errors
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">2.</span>
              <a 
                href="#common-errors" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('common-errors')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Common Error Messages
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">3.</span>
              <a 
                href="#self-signed" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('self-signed')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Cause 1: Self-Signed Certificates
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">4.</span>
              <a 
                href="#intermediate-certs" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('intermediate-certs')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Cause 2: Missing Intermediate Certificates
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">5.</span>
              <a 
                href="#expired-certs" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('expired-certs')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Cause 3: Expired Certificates
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">6.</span>
              <a 
                href="#hostname-mismatch" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('hostname-mismatch')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Cause 4: Hostname Mismatch
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">7.</span>
              <a 
                href="#proper-validation" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('proper-validation')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Proper Certificate Validation
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">8.</span>
              <a 
                href="#trust-store" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('trust-store')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Adding Certificates to Trust Store
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">9.</span>
              <a 
                href="#mtls" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('mtls')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Client Certificate Authentication (mTLS)
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">10.</span>
              <a 
                href="#debugging" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('debugging')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Debugging Certificate Issues
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">11.</span>
              <a 
                href="#tls-version" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('tls-version')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                TLS Version Configuration
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">12.</span>
              <a 
                href="#secure-config" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('secure-config')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Complete Secure Configuration
              </a>
            </li>
          </ol>
        </div>

        {/* Section 1: Understanding SSL Certificate Errors */}
        <div className="mb-8 pl-4 border-l-2 border-gray-300" id="understanding-ssl">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Understanding SSL Certificate Errors
          </h2>

          <p className="text-lg leading-relaxed mb-4">
            <strong>SSL/TLS validation happens during the TLS handshake phase</strong> of an HTTPS request. The client verifies whether the server's certificate can be trusted before establishing a secure connection.
          </p>

          <p className="text-lg leading-relaxed mb-4">
            If validation fails, .NET throws authentication exceptions to <strong>prevent insecure communication.</strong>
          </p>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />

              <div>
                <p className="font-semibold text-blue-900 mb-2">
                  Typical validation checks include:
                </p>

                <ul className="list-disc list-inside space-y-1 text-blue-900">
                  <li><strong>Certificate trust chain verification</strong></li>
                  <li><strong>Expiration validation</strong></li>
                  <li><strong>Hostname matching</strong></li>
                  <li><strong>Revocation status checks</strong></li>
                </ul>
              </div>
            </div>
          </div>

          <p className="text-lg leading-relaxed">
            When any of these fail, <strong>the HTTPS connection is rejected.</strong>
          </p>
        </div>

        {/* Section 2: Common Error Messages */}
        <div className="mb-8 pl-4 border-l-2 border-gray-300" id="common-errors">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Common Error Messages
          </h2>

          <p className="text-lg leading-relaxed mb-4">
            Developers frequently encounter errors such as:
          </p>

          <div className="bg-gray-900 text-gray-100 p-4 rounded-lg mb-4 font-mono text-sm overflow-x-auto">
            <code>
              System.Net.Http.HttpRequestException:<br />
              The SSL connection could not be established.<br />
              <br />
              AuthenticationException:<br />
              The remote certificate is invalid according to the validation procedure.
            </code>
          </div>

          <p className="text-lg leading-relaxed mb-4">
            <strong>Common chain errors include:</strong>
          </p>

          <ul className="list-disc list-inside space-y-2 text-lg mb-4">
            <li>
              <code className="bg-gray-100 px-2 py-1 rounded">UntrustedRoot</code>
            </li>
            <li>
              <code className="bg-gray-100 px-2 py-1 rounded">NotTimeValid</code>
            </li>
            <li>
              <code className="bg-gray-100 px-2 py-1 rounded">RemoteCertificateNameMismatch</code>
            </li>
          </ul>

          <p className="text-lg leading-relaxed">
            These messages indicate <strong>validation failures rather than networking issues.</strong>
          </p>
        </div>

        {/* Section 3: Self-Signed Certificates */}
        <div className="mb-8 pl-4 border-l-2 border-gray-300" id="self-signed">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Cause 1: Self-Signed Certificates in Development
          </h2>

          <p className="text-lg leading-relaxed mb-4">
            Development environments often use <strong>self-signed certificates</strong> that are not trusted by the operating system.
          </p>

          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-yellow-600 mt-1 flex-shrink-0" />

              <p className="text-yellow-900">
                <strong>Warning:</strong> Disabling validation entirely should <strong>never be used in production.</strong>
              </p>
            </div>
          </div>

          <p className="text-lg leading-relaxed mb-4">
            <strong>Development-only bypass example:</strong>
          </p>

          <div className="bg-gray-900 text-gray-100 p-4 rounded-lg mb-4 font-mono text-sm overflow-x-auto">
            <code>
              var handler = new HttpClientHandler<br />
              {'{'}<br />
              {'    '}ServerCertificateCustomValidationCallback =<br />
              {'        '}HttpClientHandler.DangerousAcceptAnyServerCertificateValidator<br />
              {'}'};
            </code>
          </div>

          <p className="text-lg leading-relaxed">
            A safer approach is <strong>trusting only a specific development certificate via thumbprint validation.</strong>
          </p>
        </div>

        {/* Section 4: Missing Intermediate Certificates */}
        <div className="mb-8 pl-4 border-l-2 border-gray-300" id="intermediate-certs">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Cause 2: Missing Intermediate Certificates
          </h2>

          <p className="text-lg leading-relaxed mb-4">
            Sometimes servers fail to send the <strong>complete certificate chain.</strong> In such cases, validation fails even when the root certificate is trusted.
          </p>

          <p className="text-lg leading-relaxed mb-4">
            <strong>Solution:</strong> Add intermediate certificates manually and rebuild the chain before validation.
          </p>

          <div className="bg-gray-900 text-gray-100 p-4 rounded-lg mb-4 font-mono text-sm overflow-x-auto">
            <code>
              chain!.ChainPolicy.ExtraStore.Add(intermediateCert);<br />
              return chain.Build(cert!);
            </code>
          </div>
        </div>

        {/* Section 5: Expired Certificates */}
        <div className="mb-8 pl-4 border-l-2 border-gray-300" id="expired-certs">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Cause 3: Expired Certificates
          </h2>

          <p className="text-lg leading-relaxed mb-4">
            <strong>Expired certificates immediately invalidate HTTPS communication.</strong>
          </p>

          <p className="text-lg leading-relaxed mb-4">
            <strong>Debug by logging certificate details:</strong>
          </p>

          <ul className="list-disc list-inside space-y-2 text-lg mb-4">
            <li>Subject</li>
            <li>Issuer</li>
            <li>Validity dates</li>
            <li>Thumbprint</li>
          </ul>

          <p className="text-lg leading-relaxed">
            Always <strong>renew certificates before expiration</strong> in production environments.
          </p>
        </div>

        {/* Section 6: Hostname Mismatch */}
        <div className="mb-8 pl-4 border-l-2 border-gray-300" id="hostname-mismatch">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Cause 4: Hostname Mismatch
          </h2>

          <p className="text-lg leading-relaxed mb-4">
            <strong>Certificates must match the domain being accessed.</strong>
          </p>

          <p className="text-lg leading-relaxed mb-4">
            <strong>Example mismatch:</strong>
          </p>

          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
            <p className="text-red-900 mb-2">
              <strong>Certificate issued for:</strong> api.company.com
            </p>

            <p className="text-red-900">
              <strong>Request sent to:</strong> internal-api.local
            </p>
          </div>

          <p className="text-lg leading-relaxed">
            Only allow <strong>controlled hostname exceptions</strong> for internal services.
          </p>
        </div>

        {/* Section 7: Proper Certificate Validation */}
        <div className="mb-8 pl-4 border-l-2 border-gray-300" id="proper-validation">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Proper Certificate Validation
          </h2>

          <p className="text-lg leading-relaxed mb-4">
            A secure implementation <strong>centralizes validation logic instead of bypassing checks.</strong>
          </p>

          <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />

              <div>
                <p className="font-semibold text-green-900 mb-2">
                  Create a reusable validator that:
                </p>

                <ul className="list-disc list-inside space-y-1 text-green-900">
                  <li><strong>Trusts approved certificates</strong></li>
                  <li><strong>Logs failures</strong></li>
                  <li><strong>Rejects unknown certificates</strong></li>
                </ul>
              </div>
            </div>
          </div>

          <p className="text-lg leading-relaxed">
            This approach <strong>maintains security while allowing controlled flexibility.</strong>
          </p>
        </div>

        {/* Section 8: Adding Certificates to Trust Store */}
        <div className="mb-8 pl-4 border-l-2 border-gray-300" id="trust-store">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Adding Certificates to Trust Store
          </h2>

          <p className="text-lg leading-relaxed mb-4">
            For internal or private certificate authorities, <strong>install certificates into the system trust store.</strong>
          </p>

          <p className="text-lg leading-relaxed mb-4">
            <strong>Example:</strong>
          </p>

          <div className="bg-gray-900 text-gray-100 p-4 rounded-lg mb-4 font-mono text-sm overflow-x-auto">
            <code>
              var store = new X509Store(StoreName.Root, StoreLocation.CurrentUser);<br />
              store.Open(OpenFlags.ReadWrite);<br />
              store.Add(cert);
            </code>
          </div>

          <p className="text-lg leading-relaxed">
            Containers should <strong>install certificates during image build.</strong>
          </p>
        </div>

        {/* Section 9: Client Certificate Authentication */}
        <div className="mb-8 pl-4 border-l-2 border-gray-300" id="mtls">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Client Certificate Authentication (mTLS)
          </h2>

          <p className="text-lg leading-relaxed mb-4">
            Some APIs require <strong>mutual TLS authentication.</strong> Attach a client certificate:
          </p>

          <div className="bg-gray-900 text-gray-100 p-4 rounded-lg mb-4 font-mono text-sm overflow-x-auto">
            <code>
              handler.ClientCertificates.Add(clientCert);
            </code>
          </div>

          <p className="text-lg leading-relaxed">
            This enables <strong>secure identity verification between services.</strong>
          </p>
        </div>

        {/* Section 10: Debugging */}
        <div className="mb-8 pl-4 border-l-2 border-gray-300" id="debugging">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Debugging Certificate Issues
          </h2>

          <p className="text-lg leading-relaxed mb-4">
            <strong>Create diagnostic tooling that records:</strong>
          </p>

          <ul className="list-disc list-inside space-y-2 text-lg mb-4">
            <li>Certificate metadata</li>
            <li>Chain status</li>
            <li>Validation errors</li>
            <li>Connection results</li>
          </ul>

          <p className="text-lg leading-relaxed">
            Diagnostics help <strong>distinguish configuration problems from trust failures.</strong>
          </p>
        </div>

        {/* Section 11: TLS Version Configuration */}
        <div className="mb-8 pl-4 border-l-2 border-gray-300" id="tls-version">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            TLS Version Configuration
          </h2>

          <p className="text-lg leading-relaxed mb-4">
            Modern applications should <strong>enforce secure TLS versions:</strong>
          </p>

          <div className="bg-gray-900 text-gray-100 p-4 rounded-lg mb-4 font-mono text-sm overflow-x-auto">
            <code>
              SslProtocols.Tls12 | SslProtocols.Tls13
            </code>
          </div>

          <p className="text-lg leading-relaxed">
            <strong>Older protocols should be disabled</strong> to avoid vulnerabilities.
          </p>
        </div>

        {/* Section 12: Complete Secure Configuration */}
        <div className="mb-8 pl-4 border-l-2 border-gray-300" id="secure-config">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Complete Secure Configuration
          </h2>

          <p className="text-lg leading-relaxed mb-4">
            A <strong>production-ready setup</strong> typically includes:
          </p>

          <ul className="list-disc list-inside space-y-2 text-lg mb-4">
            <li><strong>Trusted certificate configuration</strong></li>
            <li><strong>Strict validation callbacks</strong></li>
            <li><strong>TLS version enforcement</strong></li>
            <li><strong>Centralized HttpClient configuration</strong></li>
          </ul>

          <p className="text-lg leading-relaxed">
            This ensures <strong>consistent and secure HTTPS communication across services.</strong>
          </p>
        </div>

        {/* Summary Table */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Summary
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                    Issue
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                    Recommended Solution
                  </th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">
                    <strong>Self-signed cert</strong>
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    Trust specific dev certificate
                  </td>
                </tr>

                <tr className="bg-gray-50">
                  <td className="border border-gray-300 px-4 py-2">
                    <strong>Missing intermediate</strong>
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    Add chain certificates
                  </td>
                </tr>

                <tr>
                  <td className="border border-gray-300 px-4 py-2">
                    <strong>Expired cert</strong>
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    Renew certificate
                  </td>
                </tr>

                <tr className="bg-gray-50">
                  <td className="border border-gray-300 px-4 py-2">
                    <strong>Host mismatch</strong>
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    Use correct hostname
                  </td>
                </tr>

                <tr>
                  <td className="border border-gray-300 px-4 py-2">
                    <strong>Untrusted root</strong>
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    Add CA to trust store
                  </td>
                </tr>

                <tr className="bg-gray-50">
                  <td className="border border-gray-300 px-4 py-2">
                    <strong>TLS issues</strong>
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    Enforce TLS 1.2+
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Conclusion */}
        <div className="mb-8 bg-gray-50 border border-gray-200 rounded-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Conclusion
          </h2>

          <p className="text-lg leading-relaxed">
            <strong>SSL certificate errors are security safeguards — not obstacles.</strong> Instead of disabling validation, configure certificates properly to <strong>maintain secure communication.</strong>
          </p>
        </div>

      </div>
    </>
  );
}
// import { Code, AlertTriangle, CheckCircle, Shield, Terminal, Lock } from 'lucide-react';

// interface SSLCertificateErrorsProps {
//   onBack?: () => void;
//   onNext?: () => void;
//   onPrevious?: () => void;
//   hasNext?: boolean;
//   hasPrevious?: boolean;
//   nextTitle?: string;
//   previousTitle?: string;
//   nextExcerpt?: string;
//   previousExcerpt?: string;
// }

// export function SSLCertificateErrors({ onBack, onNext, onPrevious, hasNext, hasPrevious, nextTitle, previousTitle, nextExcerpt, previousExcerpt }: SSLCertificateErrorsProps) {
//   // For V2 blog system, render ONLY content (no BlogLayout wrapper)
//   // The V2 ArticleContent component provides its own article structure
//   return (
//     <>
//       <style>{`
//         /* Manrope font import */
//         @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;700&display=swap');
        
//         /* Apply ONLY to this blog's all text content */
//         #ssl-cert-errors-content p,
//         #ssl-cert-errors-content li,
//         #ssl-cert-errors-content span:not(.text-lg):not(.text-xl):not(.text-2xl):not(.text-4xl):not(.text-5xl),
//         #ssl-cert-errors-content div {
//           font-family: 'Manrope', sans-serif !important;
//           font-size: 16px !important;
//           font-weight: 400 !important;
//           color: #111827 !important;
//           line-height: 160% !important;
//         }
        
//         /* Exclude code blocks from dark text color - keep them light on dark background */
//         #ssl-cert-errors-content .bg-gray-900,
//         #ssl-cert-errors-content .bg-gray-900 code,
//         #ssl-cert-errors-content .bg-gray-900 * {
//           color: #f3f4f6 !important;
//         }
        
//         /* Keep main headings unchanged */
//         #ssl-cert-errors-content h1,
//         #ssl-cert-errors-content h2 {
//           font-family: inherit !important;
//           font-size: inherit !important;
//           font-weight: inherit !important;
//           color: inherit !important;
//           line-height: inherit !important;
//         }
        
//         /* Make subheadings bold */
//         #ssl-cert-errors-content h3,
//         #ssl-cert-errors-content h4 {
//           font-weight: 700 !important;
//         }
        
//         /* Drop cap for first paragraph's first letter */
//         #ssl-cert-errors-content .first-paragraph::first-letter {
//           font-size: 2.8rem;
//           font-weight: 700;
//           float: left;
//           margin-right: 0.5rem;
//           line-height: 1;
//           color: #111827;
//           font-family: 'Manrope', sans-serif;
//         }
//       `}</style>
      
//       <div id="ssl-cert-errors-content">
//         {/* Introduction */}
//         <div className="mb-8">
//           <p className="text-lg leading-relaxed mb-4 first-paragraph">
//             SSL certificate errors are among the most common issues developers encounter when making HTTPS requests in .NET applications. These errors usually occur when certificate validation fails due to trust issues, expired certificates, hostname mismatches, or incomplete certificate chains.
//           </p>
//           <p className="text-lg leading-relaxed">
//             Understanding how SSL/TLS validation works — and fixing problems correctly instead of bypassing security — is essential for building secure production systems. This guide explains how to diagnose, debug, and properly resolve SSL certificate problems in modern .NET applications.
//           </p>
//         </div>

//         {/* Table of Contents */}
//         <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
//           <h2 className="text-xl font-semibold text-gray-900 mb-4">Table of Contents</h2>
//           <ol className="space-y-2 text-gray-700">
//             <li className="flex gap-2">
//               <span className="font-medium">1.</span>
//               <a 
//                 href="#understanding-ssl" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('understanding-ssl')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Understanding SSL Certificate Errors
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">2.</span>
//               <a 
//                 href="#common-errors" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('common-errors')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Common Error Messages
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">3.</span>
//               <a 
//                 href="#self-signed" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('self-signed')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Cause 1: Self-Signed Certificates
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">4.</span>
//               <a 
//                 href="#intermediate-certs" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('intermediate-certs')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Cause 2: Missing Intermediate Certificates
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">5.</span>
//               <a 
//                 href="#expired-certs" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('expired-certs')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Cause 3: Expired Certificates
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">6.</span>
//               <a 
//                 href="#hostname-mismatch" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('hostname-mismatch')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Cause 4: Hostname Mismatch
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">7.</span>
//               <a 
//                 href="#proper-validation" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('proper-validation')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Proper Certificate Validation
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">8.</span>
//               <a 
//                 href="#trust-store" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('trust-store')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Adding Certificates to Trust Store
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">9.</span>
//               <a 
//                 href="#mtls" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('mtls')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Client Certificate Authentication (mTLS)
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">10.</span>
//               <a 
//                 href="#debugging" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('debugging')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Debugging Certificate Issues
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">11.</span>
//               <a 
//                 href="#tls-version" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('tls-version')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 TLS Version Configuration
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">12.</span>
//               <a 
//                 href="#secure-config" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('secure-config')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Complete Secure Configuration
//               </a>
//             </li>
//           </ol>
//         </div>

//         {/* Section 1: Understanding SSL Certificate Errors */}
//         <div className="mb-8 pl-4 border-l-2 border-gray-300" id="understanding-ssl">
//           <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding SSL Certificate Errors</h2>
//           <p className="text-lg leading-relaxed mb-4">
//             SSL/TLS validation happens during the TLS handshake phase of an HTTPS request. The client verifies whether the server's certificate can be trusted before establishing a secure connection.
//           </p>
//           <p className="text-lg leading-relaxed mb-4">
//             If validation fails, .NET throws authentication exceptions to prevent insecure communication.
//           </p>
//           <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
//             <div className="flex items-start gap-3">
//               <Shield className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
//               <div>
//                 <p className="font-semibold text-blue-900 mb-2">Typical validation checks include:</p>
//                 <ul className="list-disc list-inside space-y-1 text-blue-900">
//                   <li>Certificate trust chain verification</li>
//                   <li>Expiration validation</li>
//                   <li>Hostname matching</li>
//                   <li>Revocation status checks</li>
//                 </ul>
//               </div>
//             </div>
//           </div>
//           <p className="text-lg leading-relaxed">
//             When any of these fail, the HTTPS connection is rejected.
//           </p>
//         </div>

//         {/* Section 2: Common Error Messages */}
//         <div className="mb-8 pl-4 border-l-2 border-gray-300" id="common-errors">
//           <h2 className="text-2xl font-bold text-gray-900 mb-4">Common Error Messages</h2>
//           <p className="text-lg leading-relaxed mb-4">
//             Developers frequently encounter errors such as:
//           </p>
//           <div className="bg-gray-900 text-gray-100 p-4 rounded-lg mb-4 font-mono text-sm overflow-x-auto">
//             <code>
//               System.Net.Http.HttpRequestException:<br />
//               The SSL connection could not be established.<br />
//               <br />
//               AuthenticationException:<br />
//               The remote certificate is invalid according to the validation procedure.
//             </code>
//           </div>
//           <p className="text-lg leading-relaxed mb-4">
//             Common chain errors include:
//           </p>
//           <ul className="list-disc list-inside space-y-2 text-lg mb-4">
//             <li><code className="bg-gray-100 px-2 py-1 rounded">UntrustedRoot</code></li>
//             <li><code className="bg-gray-100 px-2 py-1 rounded">NotTimeValid</code></li>
//             <li><code className="bg-gray-100 px-2 py-1 rounded">RemoteCertificateNameMismatch</code></li>
//           </ul>
//           <p className="text-lg leading-relaxed">
//             These messages indicate validation failures rather than networking issues.
//           </p>
//         </div>

//         {/* Section 3: Self-Signed Certificates */}
//         <div className="mb-8 pl-4 border-l-2 border-gray-300" id="self-signed">
//           <h2 className="text-2xl font-bold text-gray-900 mb-4">Cause 1: Self-Signed Certificates in Development</h2>
//           <p className="text-lg leading-relaxed mb-4">
//             Development environments often use self-signed certificates that are not trusted by the operating system.
//           </p>
//           <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-4">
//             <div className="flex items-start gap-3">
//               <AlertTriangle className="w-5 h-5 text-yellow-600 mt-1 flex-shrink-0" />
//               <p className="text-yellow-900">
//                 <strong>Warning:</strong> Disabling validation entirely should never be used in production.
//               </p>
//             </div>
//           </div>
//           <p className="text-lg leading-relaxed mb-4">
//             Development-only bypass example:
//           </p>
//           <div className="bg-gray-900 text-gray-100 p-4 rounded-lg mb-4 font-mono text-sm overflow-x-auto">
//             <code>
//               var handler = new HttpClientHandler<br />
//               {'{'}<br />
//               {'    '}ServerCertificateCustomValidationCallback =<br />
//               {'        '}HttpClientHandler.DangerousAcceptAnyServerCertificateValidator<br />
//               {'}'};
//             </code>
//           </div>
//           <p className="text-lg leading-relaxed">
//             A safer approach is trusting only a specific development certificate via thumbprint validation.
//           </p>
//         </div>

//         {/* Section 4: Missing Intermediate Certificates */}
//         <div className="mb-8 pl-4 border-l-2 border-gray-300" id="intermediate-certs">
//           <h2 className="text-2xl font-bold text-gray-900 mb-4">Cause 2: Missing Intermediate Certificates</h2>
//           <p className="text-lg leading-relaxed mb-4">
//             Sometimes servers fail to send the complete certificate chain. In such cases, validation fails even when the root certificate is trusted.
//           </p>
//           <p className="text-lg leading-relaxed mb-4">
//             Solution: Add intermediate certificates manually and rebuild the chain before validation.
//           </p>
//           <div className="bg-gray-900 text-gray-100 p-4 rounded-lg mb-4 font-mono text-sm overflow-x-auto">
//             <code>
//               chain!.ChainPolicy.ExtraStore.Add(intermediateCert);<br />
//               return chain.Build(cert!);
//             </code>
//           </div>
//         </div>

//         {/* Section 5: Expired Certificates */}
//         <div className="mb-8 pl-4 border-l-2 border-gray-300" id="expired-certs">
//           <h2 className="text-2xl font-bold text-gray-900 mb-4">Cause 3: Expired Certificates</h2>
//           <p className="text-lg leading-relaxed mb-4">
//             Expired certificates immediately invalidate HTTPS communication.
//           </p>
//           <p className="text-lg leading-relaxed mb-4">
//             Debug by logging certificate details:
//           </p>
//           <ul className="list-disc list-inside space-y-2 text-lg mb-4">
//             <li>Subject</li>
//             <li>Issuer</li>
//             <li>Validity dates</li>
//             <li>Thumbprint</li>
//           </ul>
//           <p className="text-lg leading-relaxed">
//             Always renew certificates before expiration in production environments.
//           </p>
//         </div>

//         {/* Section 6: Hostname Mismatch */}
//         <div className="mb-8 pl-4 border-l-2 border-gray-300" id="hostname-mismatch">
//           <h2 className="text-2xl font-bold text-gray-900 mb-4">Cause 4: Hostname Mismatch</h2>
//           <p className="text-lg leading-relaxed mb-4">
//             Certificates must match the domain being accessed.
//           </p>
//           <p className="text-lg leading-relaxed mb-4">
//             Example mismatch:
//           </p>
//           <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
//             <p className="text-red-900 mb-2"><strong>Certificate issued for:</strong> api.company.com</p>
//             <p className="text-red-900"><strong>Request sent to:</strong> internal-api.local</p>
//           </div>
//           <p className="text-lg leading-relaxed">
//             Only allow controlled hostname exceptions for internal services.
//           </p>
//         </div>

//         {/* Section 7: Proper Certificate Validation */}
//         <div className="mb-8 pl-4 border-l-2 border-gray-300" id="proper-validation">
//           <h2 className="text-2xl font-bold text-gray-900 mb-4">Proper Certificate Validation</h2>
//           <p className="text-lg leading-relaxed mb-4">
//             A secure implementation centralizes validation logic instead of bypassing checks.
//           </p>
//           <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-4">
//             <div className="flex items-start gap-3">
//               <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
//               <div>
//                 <p className="font-semibold text-green-900 mb-2">Create a reusable validator that:</p>
//                 <ul className="list-disc list-inside space-y-1 text-green-900">
//                   <li>Trusts approved certificates</li>
//                   <li>Logs failures</li>
//                   <li>Rejects unknown certificates</li>
//                 </ul>
//               </div>
//             </div>
//           </div>
//           <p className="text-lg leading-relaxed">
//             This approach maintains security while allowing controlled flexibility.
//           </p>
//         </div>

//         {/* Section 8: Adding Certificates to Trust Store */}
//         <div className="mb-8 pl-4 border-l-2 border-gray-300" id="trust-store">
//           <h2 className="text-2xl font-bold text-gray-900 mb-4">Adding Certificates to Trust Store</h2>
//           <p className="text-lg leading-relaxed mb-4">
//             For internal or private certificate authorities, install certificates into the system trust store.
//           </p>
//           <p className="text-lg leading-relaxed mb-4">
//             Example:
//           </p>
//           <div className="bg-gray-900 text-gray-100 p-4 rounded-lg mb-4 font-mono text-sm overflow-x-auto">
//             <code>
//               var store = new X509Store(StoreName.Root, StoreLocation.CurrentUser);<br />
//               store.Open(OpenFlags.ReadWrite);<br />
//               store.Add(cert);
//             </code>
//           </div>
//           <p className="text-lg leading-relaxed">
//             Containers should install certificates during image build.
//           </p>
//         </div>

//         {/* Section 9: Client Certificate Authentication */}
//         <div className="mb-8 pl-4 border-l-2 border-gray-300" id="mtls">
//           <h2 className="text-2xl font-bold text-gray-900 mb-4">Client Certificate Authentication (mTLS)</h2>
//           <p className="text-lg leading-relaxed mb-4">
//             Some APIs require mutual TLS authentication. Attach a client certificate:
//           </p>
//           <div className="bg-gray-900 text-gray-100 p-4 rounded-lg mb-4 font-mono text-sm overflow-x-auto">
//             <code>
//               handler.ClientCertificates.Add(clientCert);
//             </code>
//           </div>
//           <p className="text-lg leading-relaxed">
//             This enables secure identity verification between services.
//           </p>
//         </div>

//         {/* Section 10: Debugging */}
//         <div className="mb-8 pl-4 border-l-2 border-gray-300" id="debugging">
//           <h2 className="text-2xl font-bold text-gray-900 mb-4">Debugging Certificate Issues</h2>
//           <p className="text-lg leading-relaxed mb-4">
//             Create diagnostic tooling that records:
//           </p>
//           <ul className="list-disc list-inside space-y-2 text-lg mb-4">
//             <li>Certificate metadata</li>
//             <li>Chain status</li>
//             <li>Validation errors</li>
//             <li>Connection results</li>
//           </ul>
//           <p className="text-lg leading-relaxed">
//             Diagnostics help distinguish configuration problems from trust failures.
//           </p>
//         </div>

//         {/* Section 11: TLS Version Configuration */}
//         <div className="mb-8 pl-4 border-l-2 border-gray-300" id="tls-version">
//           <h2 className="text-2xl font-bold text-gray-900 mb-4">TLS Version Configuration</h2>
//           <p className="text-lg leading-relaxed mb-4">
//             Modern applications should enforce secure TLS versions:
//           </p>
//           <div className="bg-gray-900 text-gray-100 p-4 rounded-lg mb-4 font-mono text-sm overflow-x-auto">
//             <code>
//               SslProtocols.Tls12 | SslProtocols.Tls13
//             </code>
//           </div>
//           <p className="text-lg leading-relaxed">
//             Older protocols should be disabled to avoid vulnerabilities.
//           </p>
//         </div>

//         {/* Section 12: Complete Secure Configuration */}
//         <div className="mb-8 pl-4 border-l-2 border-gray-300" id="secure-config">
//           <h2 className="text-2xl font-bold text-gray-900 mb-4">Complete Secure Configuration</h2>
//           <p className="text-lg leading-relaxed mb-4">
//             A production-ready setup typically includes:
//           </p>
//           <ul className="list-disc list-inside space-y-2 text-lg mb-4">
//             <li>Trusted certificate configuration</li>
//             <li>Strict validation callbacks</li>
//             <li>TLS version enforcement</li>
//             <li>Centralized HttpClient configuration</li>
//           </ul>
//           <p className="text-lg leading-relaxed">
//             This ensures consistent and secure HTTPS communication across services.
//           </p>
//         </div>

//         {/* Summary Table */}
//         <div className="mb-8">
//           <h2 className="text-2xl font-bold text-gray-900 mb-4">Summary</h2>
//           <div className="overflow-x-auto">
//             <table className="w-full border-collapse border border-gray-300">
//               <thead>
//                 <tr className="bg-gray-100">
//                   <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Issue</th>
//                   <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Recommended Solution</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr>
//                   <td className="border border-gray-300 px-4 py-2">Self-signed cert</td>
//                   <td className="border border-gray-300 px-4 py-2">Trust specific dev certificate</td>
//                 </tr>
//                 <tr className="bg-gray-50">
//                   <td className="border border-gray-300 px-4 py-2">Missing intermediate</td>
//                   <td className="border border-gray-300 px-4 py-2">Add chain certificates</td>
//                 </tr>
//                 <tr>
//                   <td className="border border-gray-300 px-4 py-2">Expired cert</td>
//                   <td className="border border-gray-300 px-4 py-2">Renew certificate</td>
//                 </tr>
//                 <tr className="bg-gray-50">
//                   <td className="border border-gray-300 px-4 py-2">Host mismatch</td>
//                   <td className="border border-gray-300 px-4 py-2">Use correct hostname</td>
//                 </tr>
//                 <tr>
//                   <td className="border border-gray-300 px-4 py-2">Untrusted root</td>
//                   <td className="border border-gray-300 px-4 py-2">Add CA to trust store</td>
//                 </tr>
//                 <tr className="bg-gray-50">
//                   <td className="border border-gray-300 px-4 py-2">TLS issues</td>
//                   <td className="border border-gray-300 px-4 py-2">Enforce TLS 1.2+</td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* Conclusion */}
//         <div className="mb-8 bg-gray-50 border border-gray-200 rounded-lg p-6">
//           <h2 className="text-2xl font-bold text-gray-900 mb-4">Conclusion</h2>
//           <p className="text-lg leading-relaxed">
//             SSL certificate errors are security safeguards — not obstacles. Instead of disabling validation, configure certificates properly to maintain secure communication.
//           </p>
//         </div>
//       </div>
//     </>
//   );
// }