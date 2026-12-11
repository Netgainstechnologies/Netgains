import { useState } from 'react';
import { Lock, Mail, Users, Award, AlertCircle, BarChart3, Shield, TrendingUp, CheckCircle2, ArrowRight, DollarSign, Zap, Target, Headphones } from 'lucide-react';
import { BrandBlock } from './BrandBlock';
import { SignInInput } from './SignInInput';
import { SignInButton } from './SignInButton';

interface SignInScreenProps {
  onSignIn: (email: string, password: string) => void;
  onApplyPartnership: () => void;
  onForgotPassword: () => void;
}

export function SignInScreen({ 
  onSignIn,
  onApplyPartnership,
  onForgotPassword 
}: SignInScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate sign-in
    setTimeout(() => {
      if (email === 'demo@partner.com' && password === 'demo123') {
        onSignIn(email, password);
      } else {
        setError('Invalid email or password. Please try again.');
      }
      setIsLoading(false);
    }, 1000);
  };

  const features = [
    {
      icon: BarChart3,
      title: 'Real-Time Analytics',
      description: 'Track sales, revenue, and customer metrics with live dashboard insights',
      color: '#0061bb',
      bgColor: '#0061bb'
    },
    {
      icon: DollarSign,
      title: 'Commission Tracking',
      description: 'View earnings, payment history, and pending commissions instantly',
      color: '#4d90cf',
      bgColor: '#4d90cf'
    },
    {
      icon: TrendingUp,
      title: 'Growth Resources',
      description: 'Access sales tools, marketing materials, and training resources',
      color: '#66a0d6',
      bgColor: '#66a0d6'
    }
  ];

  const stats = [
    { value: '500+', label: 'Active Partners', icon: Users, color: '#0061bb' },
    { value: '99.9%', label: 'Uptime SLA', icon: Shield, color: '#4d90cf' },
    { value: '24/7', label: 'Support', icon: Headphones, color: '#cf8c4d' }
  ];

  const benefits = [
    { text: '25-40% Partner Margins', icon: CheckCircle2 },
    { text: 'Dedicated Success Manager', icon: CheckCircle2 },
    { text: 'Priority Technical Support', icon: CheckCircle2 },
    { text: 'Marketing Co-Investment', icon: CheckCircle2 }
  ];

  return (
    <div className="pt-[60px] sm:pt-[72px] bg-white relative overflow-hidden">
      {/* Decorative Background Elements - Solid Colors */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Top right circle */}
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-[#99c0e4] opacity-10"></div>
        {/* Bottom left circle */}
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-[#ddad80] opacity-10"></div>
        {/* Top left square */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#80b0dd] opacity-5 rotate-12"></div>
        {/* Bottom right square */}
        <div className="absolute bottom-32 right-20 w-24 h-24 bg-[#d69c66] opacity-5 -rotate-12"></div>
        {/* Center accent circles */}
        <div className="absolute top-1/3 left-1/4 w-16 h-16 rounded-full bg-[#0061bb] opacity-5"></div>
        <div className="absolute bottom-1/3 right-1/3 w-20 h-20 rounded-full bg-[#cf8c4d] opacity-5"></div>
      </div>
      
      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          
          {/* Left Column - Enhanced Features */}
          <div className="hidden lg:block space-y-8">
            <BrandBlock />
            
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#0061bb] rounded-full mb-6 shadow-md">
                <Award className="w-4 h-4 text-white" />
                <span className="text-sm font-semibold text-white">Trusted Partner Portal</span>
              </div>

              <h2 className="text-4xl lg:text-5xl mb-4 text-gray-900 leading-tight">
                Partner Portal
              </h2>
              
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Access your dedicated partner dashboard to manage clients, track commissions in real-time, and grow your business with enterprise-grade tools.
              </p>

              {/* Benefits List */}
              <div className="space-y-3 mb-10">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#0061bb] flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700 font-medium">{benefit.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Enhanced Features - Card Stack */}
            <div className="space-y-4">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="group bg-white rounded-2xl p-6 border-2 border-gray-200 hover:border-[#0061bb] hover:shadow-2xl transition-all duration-300 relative overflow-hidden"
                >
                  {/* Color accent bar on left */}
                  <div 
                    className="absolute left-0 top-0 bottom-0 w-1.5 transition-all duration-300 group-hover:w-2"
                    style={{ backgroundColor: feature.color }}
                  ></div>

                  <div className="flex items-start gap-4 relative z-10">
                    <div 
                      className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg"
                      style={{ backgroundColor: feature.bgColor }}
                    >
                      <feature.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg mb-2 text-gray-900 group-hover:text-[#0061bb] transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed text-sm">
                        {feature.description}
                      </p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300" />
                  </div>
                </div>
              ))}
            </div>

            {/* Stats Cards - Horizontal */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-xl p-4 border-2 border-gray-200 text-center hover:shadow-lg transition-all duration-300"
                >
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-3"
                    style={{ backgroundColor: stat.color }}
                  >
                    <stat.icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-xs text-gray-600 leading-tight">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Enhanced Login Card */}
          <div className="flex items-start justify-center lg:justify-end">
            <div className="w-full max-w-[520px] relative">
              {/* Decorative accent cards behind main card */}
              <div className="absolute -top-4 -left-4 w-full h-full bg-[#99c0e4] rounded-2xl opacity-20 hidden sm:block"></div>
              <div className="absolute -top-2 -left-2 w-full h-full bg-[#66a0d6] rounded-2xl opacity-30 hidden sm:block"></div>
              
              {/* Main Card */}
              <div className="relative bg-white rounded-2xl shadow-2xl p-8 sm:p-10 border-2 border-gray-200">
                {/* Multi-colored accent bars at top */}
                <div className="absolute top-0 left-0 right-0 h-2 flex rounded-t-2xl overflow-hidden">
                  <div className="flex-1 bg-[#0061bb]"></div>
                  <div className="flex-1 bg-[#4d90cf]"></div>
                  <div className="flex-1 bg-[#66a0d6]"></div>
                  <div className="flex-1 bg-[#cf8c4d]"></div>
                </div>

                {/* Card Header */}
                <div className="text-center mb-8 mt-2">
                  <div className="relative inline-block mb-4">
                    <div className="w-20 h-20 bg-[#0061bb] rounded-2xl flex items-center justify-center shadow-xl">
                      <Lock className="w-10 h-10 text-white" />
                    </div>
                    {/* Small accent badge */}
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#cf8c4d] rounded-lg flex items-center justify-center shadow-lg">
                      <Shield className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  
                  <h2 className="text-2xl sm:text-3xl mb-3 text-gray-900">
                    Reseller Portal Sign In
                  </h2>
                  
                  <p className="text-base text-gray-600">
                    Access your dashboard to manage sales, track earnings, and grow your business
                  </p>
                </div>

                {/* Error Message */}
                {error && (
                  <div className="mb-6 bg-red-50 border-2 border-red-500 rounded-xl p-4 flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-red-800 font-medium">{error}</p>
                  </div>
                )}

                {/* Sign In Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address
                    </label>
                    <SignInInput
                      type="email"
                      placeholder="partner@company.com"
                      icon={Mail}
                      value={email}
                      onChange={setEmail}
                      disabled={isLoading}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Password
                    </label>
                    <SignInInput
                      type="password"
                      placeholder="Enter your password"
                      icon={Lock}
                      value={password}
                      onChange={setPassword}
                      disabled={isLoading}
                    />
                  </div>

                  {/* Remember Me & Forgot Password */}
                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        disabled={isLoading}
                        className="w-4 h-4 rounded border-gray-300 text-[#0061bb] focus:ring-[#0061bb]"
                      />
                      <span className="text-gray-600 group-hover:text-gray-900 transition-colors">Remember me</span>
                    </label>

                    <button
                      type="button"
                      onClick={onForgotPassword}
                      className="text-[#0061bb] hover:text-[#4d90cf] font-semibold transition-colors"
                      disabled={isLoading}
                    >
                      Forgot password?
                    </button>
                  </div>

                  {/* Sign In Button */}
                  <SignInButton
                    variant="primary"
                    fullWidth
                    disabled={isLoading}
                    loading={isLoading}
                  >
                    {isLoading ? 'Signing in...' : 'Sign In to Portal'}
                  </SignInButton>
                </form>

                {/* Trust indicators below form */}
                <div className="mt-6 pt-6 border-t-2 border-gray-200">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="text-center">
                      <div className="w-10 h-10 bg-[#0061bb] rounded-lg flex items-center justify-center mx-auto mb-2">
                        <Lock className="w-5 h-5 text-white" />
                      </div>
                      <div className="text-xs font-medium text-gray-700">Secure</div>
                    </div>
                    <div className="text-center">
                      <div className="w-10 h-10 bg-[#4d90cf] rounded-lg flex items-center justify-center mx-auto mb-2">
                        <Shield className="w-5 h-5 text-white" />
                      </div>
                      <div className="text-xs font-medium text-gray-700">Encrypted</div>
                    </div>
                    <div className="text-center">
                      <div className="w-10 h-10 bg-[#66a0d6] rounded-lg flex items-center justify-center mx-auto mb-2">
                        <Award className="w-5 h-5 text-white" />
                      </div>
                      <div className="text-xs font-medium text-gray-700">Enterprise</div>
                    </div>
                  </div>
                </div>

                {/* Divider */}
                <div className="relative my-8">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t-2 border-gray-200" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-gray-500 font-medium">
                      Don't have an account?
                    </span>
                  </div>
                </div>

                {/* Apply for Partnership Button */}
                <SignInButton
                  variant="outline"
                  fullWidth
                  onClick={onApplyPartnership}
                >
                  Apply for Partnership
                </SignInButton>

                {/* Demo credentials hint */}
                
              </div>
            </div>
          </div>
        </div>

        {/* Mobile-only features section */}
        <div className="lg:hidden mt-12 space-y-6">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#0061bb] rounded-full mb-4 shadow-md">
              <Award className="w-4 h-4 text-white" />
              <span className="text-sm font-semibold text-white">Partner Benefits</span>
            </div>
            <h3 className="text-2xl mb-2 text-gray-900">
              Partner Portal Features
            </h3>
            <p className="text-gray-600">Everything you need to succeed</p>
          </div>
          
          <div className="space-y-4">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-6 border-2 border-gray-200 shadow-lg relative overflow-hidden"
              >
                {/* Color accent bar */}
                <div 
                  className="absolute left-0 top-0 bottom-0 w-1.5"
                  style={{ backgroundColor: feature.color }}
                ></div>

                <div className="flex items-start gap-4">
                  <div 
                    className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg"
                    style={{ backgroundColor: feature.bgColor }}
                  >
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-2 text-lg">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile stats */}
          <div className="grid grid-cols-3 gap-3">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl p-4 border-2 border-gray-200 text-center shadow-md"
              >
                <div 
                  className="w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-2"
                  style={{ backgroundColor: stat.color }}
                >
                  <stat.icon className="w-5 h-5 text-white" />
                </div>
                <div className="text-lg font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-xs text-gray-600 leading-tight">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Mobile benefits */}
          <div className="bg-white rounded-2xl p-6 border-2 border-gray-200 shadow-lg">
            <h4 className="font-semibold text-gray-900 mb-4 text-center">Partner Benefits</h4>
            <div className="space-y-3">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#0061bb] flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-gray-700 text-sm font-medium">{benefit.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}