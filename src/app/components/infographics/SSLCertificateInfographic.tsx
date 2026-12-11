import { 
  Shield, 
  AlertTriangle, 
  Search, 
  CheckCircle, 
  Lock, 
  FileCheck, 
  Link2, 
  ArrowRight,
  Clock,
  Server,
  Key
} from 'lucide-react';

export function SSLCertificateInfographic() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-[720px] bg-white rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8">
        
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2 sm:mb-3">
            Solving SSL Certificate Errors in Modern .NET Applications
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Diagnose, debug, and resolve SSL/TLS validation failures securely.
          </p>
        </div>

        {/* 3-Step Process Flow */}
        <div className="space-y-4 sm:space-y-6 mb-6 sm:mb-8">
          
          {/* Step 1 - Identify (Yellow) */}
          <div className="relative">
            <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg sm:rounded-xl p-4 sm:p-6 shadow-lg border-2 border-yellow-300">
              <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                <div className="bg-yellow-400 text-yellow-900 rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center font-bold text-base sm:text-lg flex-shrink-0">
                  1
                </div>
                <AlertTriangle className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-600 flex-shrink-0" />
              </div>
              
              <h2 className="text-lg sm:text-xl font-bold text-yellow-900 mb-2 sm:mb-3">
                SSL Certificate Errors?
              </h2>
              
              <ul className="space-y-1.5 sm:space-y-2 mb-3 sm:mb-4 text-xs sm:text-sm text-gray-800">
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600 mt-1">•</span>
                  <span>Self-signed certificates</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600 mt-1">•</span>
                  <span>Missing intermediate certificates</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600 mt-1">•</span>
                  <span>Expired certificates</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600 mt-1">•</span>
                  <span>Hostname mismatch</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600 mt-1">•</span>
                  <span>Untrusted root CA</span>
                </li>
              </ul>

              <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-2.5 sm:p-3">
                <h3 className="font-semibold text-yellow-900 mb-1.5 sm:mb-2 text-xs sm:text-sm flex items-center gap-2">
                  <FileCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
                  Common Error Messages:
                </h3>
                <ul className="space-y-1 text-[10px] sm:text-xs text-gray-700">
                  <li className="font-mono bg-white rounded px-2 py-1 break-all">UntrustedRoot</li>
                  <li className="font-mono bg-white rounded px-2 py-1 break-all">NotTimeValid</li>
                  <li className="font-mono bg-white rounded px-2 py-1 break-all">RemoteCertificateNameMismatch</li>
                  <li className="font-mono bg-white rounded px-2 py-1 break-all">"The SSL connection could not be established"</li>
                </ul>
              </div>
            </div>
            
            {/* Arrow Down */}
            <div className="flex justify-center my-3 sm:my-4">
              <div className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400 rotate-90">
                <ArrowRight className="w-full h-full" />
              </div>
            </div>
          </div>

          {/* Step 2 - Diagnose (Blue) */}
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg sm:rounded-xl p-4 sm:p-6 shadow-lg border-2 border-blue-300">
              <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                <div className="bg-blue-400 text-blue-900 rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center font-bold text-base sm:text-lg flex-shrink-0">
                  2
                </div>
                <Search className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 flex-shrink-0" />
              </div>
              
              <h2 className="text-lg sm:text-xl font-bold text-blue-900 mb-3 sm:mb-4">
                Diagnose & Debug
              </h2>

              <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-3 sm:mb-4">
                <div className="text-center">
                  <div className="bg-blue-200 rounded-full w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center mx-auto mb-1.5 sm:mb-2">
                    <FileCheck className="w-5 h-5 sm:w-6 sm:h-6 text-blue-700" />
                  </div>
                  <p className="text-[10px] sm:text-xs text-gray-700 font-medium leading-tight">Check certificate details</p>
                </div>
                <div className="text-center">
                  <div className="bg-blue-200 rounded-full w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center mx-auto mb-1.5 sm:mb-2">
                    <Search className="w-5 h-5 sm:w-6 sm:h-6 text-blue-700" />
                  </div>
                  <p className="text-[10px] sm:text-xs text-gray-700 font-medium leading-tight">Debug HTTPS request</p>
                </div>
                <div className="text-center">
                  <div className="bg-blue-200 rounded-full w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center mx-auto mb-1.5 sm:mb-2">
                    <Link2 className="w-5 h-5 sm:w-6 sm:h-6 text-blue-700" />
                  </div>
                  <p className="text-[10px] sm:text-xs text-gray-700 font-medium leading-tight">Analyze certificate chain</p>
                </div>
              </div>
              
              <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-gray-800">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Log certificate Subject, Issuer, Validity dates, Thumbprint</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Inspect chain errors and missing intermediates</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Use diagnostic handlers for HTTPS requests</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Debug TLS handshake failures</span>
                </li>
              </ul>
            </div>
            
            {/* Arrow Down */}
            <div className="flex justify-center my-3 sm:my-4">
              <div className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400 rotate-90">
                <ArrowRight className="w-full h-full" />
              </div>
            </div>
          </div>

          {/* Step 3 - Implement (Green) */}
          <div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg sm:rounded-xl p-4 sm:p-6 shadow-lg border-2 border-green-300">
              <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                <div className="bg-green-400 text-green-900 rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center font-bold text-base sm:text-lg flex-shrink-0">
                  3
                </div>
                <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-green-600 flex-shrink-0" />
              </div>
              
              <h2 className="text-lg sm:text-xl font-bold text-green-900 mb-2 sm:mb-3">
                Secure Configuration
              </h2>
              
              <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-gray-800">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">✓</span>
                  <span>Add certificates to OS trust store</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">✓</span>
                  <span>Trust specific development certificates <span className="text-xs text-red-600 font-semibold">(never bypass in production)</span></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">✓</span>
                  <span>Renew expired certificates</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">✓</span>
                  <span>Use correct hostname (CN / SAN match)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">✓</span>
                  <span>Add intermediate certificates</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">✓</span>
                  <span>Enforce TLS 1.2+ / TLS 1.3</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">✓</span>
                  <span>Centralize HttpClient configuration</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">✓</span>
                  <span>Enable client certificate authentication (mTLS) when required</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Summary Table */}
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg sm:rounded-xl p-4 sm:p-6 border border-gray-200 shadow-md">
          <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-3 sm:mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 flex-shrink-0" />
            <span className="text-sm sm:text-base">Quick Reference: Issue → Solution</span>
          </h3>
          
          <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
            <table className="w-full text-xs sm:text-sm min-w-[400px]">
              <thead>
                <tr className="border-b-2 border-gray-300">
                  <th className="text-left py-2 px-2 sm:px-3 font-bold text-gray-700 bg-gray-200">Issue</th>
                  <th className="text-left py-2 px-2 sm:px-3 font-bold text-gray-700 bg-gray-200">Solution</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-200 hover:bg-white transition-colors">
                  <td className="py-2 px-2 sm:px-3">
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <Key className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-600 flex-shrink-0" />
                      <span className="font-medium">Self-signed cert</span>
                    </div>
                  </td>
                  <td className="py-2 px-2 sm:px-3 text-gray-700">Trust specific dev certificate</td>
                </tr>
                <tr className="border-b border-gray-200 hover:bg-white transition-colors">
                  <td className="py-2 px-2 sm:px-3">
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <Link2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-600 flex-shrink-0" />
                      <span className="font-medium">Missing intermediates</span>
                    </div>
                  </td>
                  <td className="py-2 px-2 sm:px-3 text-gray-700">Add chain certificates</td>
                </tr>
                <tr className="border-b border-gray-200 hover:bg-white transition-colors">
                  <td className="py-2 px-2 sm:px-3">
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-600 flex-shrink-0" />
                      <span className="font-medium">Expired cert</span>
                    </div>
                  </td>
                  <td className="py-2 px-2 sm:px-3 text-gray-700">Renew certificate</td>
                </tr>
                <tr className="border-b border-gray-200 hover:bg-white transition-colors">
                  <td className="py-2 px-2 sm:px-3">
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <Server className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-600 flex-shrink-0" />
                      <span className="font-medium">Host mismatch</span>
                    </div>
                  </td>
                  <td className="py-2 px-2 sm:px-3 text-gray-700">Use correct hostname</td>
                </tr>
                <tr className="border-b border-gray-200 hover:bg-white transition-colors">
                  <td className="py-2 px-2 sm:px-3">
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <AlertTriangle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-600 flex-shrink-0" />
                      <span className="font-medium">Untrusted root</span>
                    </div>
                  </td>
                  <td className="py-2 px-2 sm:px-3 text-gray-700">Add CA to trust store</td>
                </tr>
                <tr className="hover:bg-white transition-colors">
                  <td className="py-2 px-2 sm:px-3">
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <Lock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-600 flex-shrink-0" />
                      <span className="font-medium">TLS issues</span>
                    </div>
                  </td>
                  <td className="py-2 px-2 sm:px-3 text-gray-700">Enforce TLS 1.2+</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
