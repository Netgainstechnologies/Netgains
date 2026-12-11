import { 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Home, 
  Globe,
  Rocket,
  Shield,
  DollarSign,
  Wrench,
  Scale,
  Server,
  Network,
  Cloud,
  Headphones,
  Coins
} from 'lucide-react';

export function EmailDeliveryStackInfographic() {
  return (
    <div 
      className="w-full min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8"
      style={{ 
        background: 'linear-gradient(135deg, #fef3f3 0%, #fff9e6 100%)'
      }}
    >
      <div 
        className="w-full max-w-[320px] sm:max-w-[640px] lg:max-w-[960px] xl:max-w-[1200px]"
        style={{
          backgroundColor: '#ffffff',
          borderRadius: '16px',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.08)',
          overflow: 'hidden'
        }}
      >
        {/* Three Column Grid - Responsive: 1 col mobile, 1 col tablet, 3 cols desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
          
          {/* COLUMN 1: NETGAINS */}
          <div 
            style={{ 
              background: 'linear-gradient(to bottom right, #ecfdf5, #f0fdfa)',
              padding: '24px',
              borderRight: '1px solid #f3f4f6'
            }}
          >
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '12px' }}>
              <div 
                style={{ 
                  width: '40px',
                  height: '40px',
                  margin: '0 auto 12px',
                  borderRadius: '8px',
                  backgroundColor: '#0d9488',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  fontWeight: '700',
                  color: '#ffffff'
                }}
              >
                N
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: '#1f2937', marginBottom: '8px', margin: '0' }}>
                NETGAINS
              </h3>
            </div>

            {/* Subtitle */}
            <p style={{ fontSize: '14px', fontWeight: '600', color: '#374151', textAlign: 'center', marginBottom: '24px' }}>
              Purpose-built for Indian Messaging
            </p>

            {/* Bullet Points */}
            <div style={{ marginBottom: '24px' }}>
              {/* Bullet 1 */}
              <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
                <CheckCircle2 style={{ width: '20px', height: '20px', color: '#0d9488', flexShrink: 0, marginTop: '2px' }} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '2px', margin: '0 0 2px 0' }}>
                    India-First Infrastructure
                  </p>
                  <p style={{ fontSize: '12px', fontWeight: '400', color: '#4b5563', margin: '0' }}>
                    Optimized for local ISP & compliance
                  </p>
                </div>
              </div>

              {/* Bullet 2 */}
              <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', alignItems: 'flex-start' }}>
                <CheckCircle2 style={{ width: '20px', height: '20px', color: '#0d9488', flexShrink: 0, marginTop: '2px' }} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '2px', margin: '0 0 2px 0' }}>
                    Superior Deliverability
                  </p>
                  <p style={{ fontSize: '12px', fontWeight: '400', color: '#4b5563', margin: '0' }}>
                    Direct ISP relationships, 99.9% uptime
                  </p>
                </div>
                <Rocket style={{ width: '24px', height: '24px', color: '#14b8a6', flexShrink: 0, marginLeft: '8px' }} />
              </div>

              {/* Bullet 3 */}
              <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', alignItems: 'flex-start' }}>
                <CheckCircle2 style={{ width: '20px', height: '20px', color: '#0d9488', flexShrink: 0, marginTop: '2px' }} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '2px', margin: '0 0 2px 0' }}>
                    Data Residency & Compliance
                  </p>
                  <p style={{ fontSize: '12px', fontWeight: '400', color: '#4b5563', margin: '0' }}>
                    Data hosted in India, DPDP Act, IT Act alignment
                  </p>
                </div>
                <Shield style={{ width: '24px', height: '24px', color: '#14b8a6', flexShrink: 0, marginLeft: '8px' }} />
              </div>

              {/* Bullet 4 */}
              <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                <CheckCircle2 style={{ width: '20px', height: '20px', color: '#0d9488', flexShrink: 0, marginTop: '2px' }} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '2px', margin: '0 0 2px 0' }}>
                    Low Cost at Scale
                  </p>
                  <p style={{ fontSize: '12px', fontWeight: '400', color: '#4b5563', margin: '0' }}>
                    Cost-efficient and predictable pricing
                  </p>
                </div>
                <DollarSign style={{ width: '24px', height: '24px', color: '#14b8a6', flexShrink: 0, marginLeft: '8px' }} />
              </div>
            </div>

            {/* Architecture Diagram */}
            <div style={{ marginTop: '24px', paddingTop: '24px', borderTop: '1px solid #99f6e4' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '8px' }}>
                {/* Box 1 - Sender */}
                <div style={{ textAlign: 'center' }}>
                  <div style={{ 
                    width: '40px', 
                    height: '32px', 
                    backgroundColor: '#ccfbf1',
                    border: '2px solid #5eead4',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '4px'
                  }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0f766e" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                      <circle cx="12" cy="7" r="4"/>
                    </svg>
                  </div>
                  <p style={{ fontSize: '8px', fontWeight: '500', color: '#4b5563', margin: '0' }}>Sender</p>
                </div>

                {/* Arrow */}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#14b8a6" strokeWidth="2">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>

                {/* Box 2 - NetGains */}
                <div style={{ textAlign: 'center' }}>
                  <div style={{ 
                    width: '56px', 
                    height: '40px', 
                    background: 'linear-gradient(to bottom right, #14b8a6, #0d9488)',
                    border: '2px solid #0f766e',
                    borderRadius: '4px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    marginBottom: '4px'
                  }}>
                    <p style={{ fontSize: '9px', fontWeight: '700', color: '#ffffff', margin: '0', lineHeight: '1' }}>NetGains</p>
                    <p style={{ fontSize: '7px', fontWeight: '400', color: '#ccfbf1', margin: '0', lineHeight: '1' }}>India</p>
                    <div style={{ 
                      position: 'absolute', 
                      top: '4px', 
                      right: '4px', 
                      width: '8px', 
                      height: '8px', 
                      backgroundColor: '#4ade80', 
                      borderRadius: '50%' 
                    }} />
                  </div>
                  <p style={{ fontSize: '8px', fontWeight: '500', color: '#4b5563', margin: '0' }}>Direct Route</p>
                </div>

                {/* Arrow */}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#14b8a6" strokeWidth="2">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>

                {/* Box 3 - Inbox */}
                <div style={{ textAlign: 'center' }}>
                  <div style={{ 
                    width: '40px', 
                    height: '32px', 
                    backgroundColor: '#0d9488',
                    border: '2px solid #0f766e',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '4px'
                  }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </div>
                  <p style={{ fontSize: '8px', fontWeight: '500', color: '#4b5563', margin: '0' }}>Inbox</p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div style={{ paddingTop: '16px', borderTop: '1px solid #99f6e4', marginTop: '16px', display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
              <CheckCircle2 style={{ width: '16px', height: '16px', color: '#0d9488', flexShrink: 0 }} />
              <p style={{ fontSize: '12px', fontWeight: '400', color: '#374151', margin: '0' }}>
                <span style={{ fontWeight: '600' }}>Tailored for your Indian</span> delivery needs
              </p>
            </div>
          </div>

          {/* COLUMN 2: IN-HOUSE */}
          <div 
            style={{ 
              background: 'linear-gradient(to bottom right, #fef2f2, #fdf2f8)',
              padding: '24px',
              borderRight: '1px solid #f3f4f6'
            }}
          >
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '12px' }}>
              <div 
                style={{ 
                  width: '40px',
                  height: '40px',
                  margin: '0 auto 12px',
                  borderRadius: '8px',
                  backgroundColor: '#fee2e2',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Home style={{ width: '24px', height: '24px', color: '#dc2626' }} />
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: '#1f2937', marginBottom: '8px', margin: '0' }}>
                IN-HOUSE
              </h3>
            </div>

            {/* Subtitle */}
            <p style={{ fontSize: '14px', fontWeight: '600', color: '#374151', textAlign: 'center', marginBottom: '24px' }}>
              Control, but High Operational Load
            </p>

            {/* Bullet Points */}
            <div style={{ marginBottom: '24px' }}>
              {/* Bullet 1 */}
              <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
                <AlertTriangle style={{ width: '20px', height: '20px', color: '#ef4444', flexShrink: 0, marginTop: '2px' }} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '2px', margin: '0 0 2px 0' }}>
                    High Infrastructure Costs
                  </p>
                  <p style={{ fontSize: '12px', fontWeight: '400', color: '#4b5563', margin: '0' }}>
                    Building & maintaining in-house costs time and money
                  </p>
                </div>
              </div>

              {/* Bullet 2 */}
              <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', alignItems: 'flex-start' }}>
                <XCircle style={{ width: '20px', height: '20px', color: '#ef4444', flexShrink: 0, marginTop: '2px' }} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '2px', margin: '0 0 2px 0' }}>
                    Technical Overhead
                  </p>
                  <p style={{ fontSize: '12px', fontWeight: '400', color: '#4b5563', margin: '0' }}>
                    24x7 IT & compliance burden
                  </p>
                </div>
                <Wrench style={{ width: '24px', height: '24px', color: '#f87171', flexShrink: 0, marginLeft: '8px' }} />
              </div>

              {/* Bullet 3 */}
              <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', alignItems: 'flex-start' }}>
                <XCircle style={{ width: '20px', height: '20px', color: '#ef4444', flexShrink: 0, marginTop: '2px' }} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '2px', margin: '0 0 2px 0' }}>
                    Regulatory Challenges
                  </p>
                  <p style={{ fontSize: '12px', fontWeight: '400', color: '#4b5563', margin: '0' }}>
                    Complex India-specific regulation
                  </p>
                </div>
                <Scale style={{ width: '24px', height: '24px', color: '#f87171', flexShrink: 0, marginLeft: '8px' }} />
              </div>

              {/* Bullet 4 */}
              <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                <XCircle style={{ width: '20px', height: '20px', color: '#ef4444', flexShrink: 0, marginTop: '2px' }} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '2px', margin: '0 0 2px 0' }}>
                    Risk of Failures
                  </p>
                  <p style={{ fontSize: '12px', fontWeight: '400', color: '#4b5563', margin: '0' }}>
                    Email outages impact entire business
                  </p>
                </div>
                <Server style={{ width: '24px', height: '24px', color: '#f87171', flexShrink: 0, marginLeft: '8px' }} />
              </div>
            </div>

            {/* Architecture Diagram */}
            <div style={{ marginTop: '24px', paddingTop: '24px', borderTop: '1px solid #fecaca' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                {/* Box 1 - App */}
                <div style={{ textAlign: 'center' }}>
                  <div style={{ 
                    width: '40px', 
                    height: '32px', 
                    backgroundColor: '#fecaca',
                    border: '2px solid #f87171',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '4px'
                  }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7f1d1d" strokeWidth="2">
                      <rect x="3" y="3" width="7" height="7"/>
                      <rect x="14" y="3" width="7" height="7"/>
                      <rect x="14" y="14" width="7" height="7"/>
                      <rect x="3" y="14" width="7" height="7"/>
                    </svg>
                  </div>
                  <p style={{ fontSize: '8px', fontWeight: '500', color: '#4b5563', margin: '0' }}>App</p>
                </div>

                {/* Arrow Down */}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#f87171" strokeWidth="2">
                  <line x1="12" y1="5" x2="12" y2="19"/>
                  <polyline points="19 12 12 19 5 12"/>
                </svg>

                {/* Server Stack */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    {/* Server 1 */}
                    <div style={{ 
                      width: '48px', 
                      height: '24px', 
                      backgroundColor: '#fca5a5',
                      border: '2px solid #ef4444',
                      borderRadius: '4px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative'
                    }}>
                      <p style={{ fontSize: '7px', fontWeight: '700', color: '#7f1d1d', margin: '0' }}>Server 1</p>
                      <AlertTriangle style={{ 
                        width: '10px', 
                        height: '10px', 
                        color: '#dc2626', 
                        position: 'absolute', 
                        top: '-4px', 
                        right: '-4px' 
                      }} />
                    </div>

                    {/* Server 2 */}
                    <div style={{ 
                      width: '48px', 
                      height: '24px', 
                      backgroundColor: '#fca5a5',
                      border: '2px solid #ef4444',
                      borderRadius: '4px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative'
                    }}>
                      <p style={{ fontSize: '7px', fontWeight: '700', color: '#7f1d1d', margin: '0' }}>Server 2</p>
                      <Wrench style={{ 
                        width: '10px', 
                        height: '10px', 
                        color: '#dc2626', 
                        position: 'absolute', 
                        top: '-4px', 
                        right: '-4px' 
                      }} />
                    </div>
                  </div>

                  {/* Arrow Right */}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#f87171" strokeWidth="2">
                    <polyline points="9 18 15 12 9 6"/>
                  </svg>

                  {/* Email Delivery */}
                  <div style={{ 
                    width: '40px', 
                    height: '32px', 
                    backgroundColor: '#f87171',
                    border: '2px solid #dc2626',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div style={{ paddingTop: '16px', borderTop: '1px solid #fecaca', marginTop: '16px', display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
              <XCircle style={{ width: '16px', height: '16px', color: '#ef4444', flexShrink: 0 }} />
              <p style={{ fontSize: '12px', fontWeight: '600', color: '#374151', margin: '0' }}>
                Heavy technical & compliance burden
              </p>
            </div>
          </div>

          {/* COLUMN 3: GLOBAL ESPs */}
          <div 
            style={{ 
              background: 'linear-gradient(to bottom right, #faf5ff, #eef2ff)',
              padding: '24px'
            }}
          >
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '12px' }}>
              <div 
                style={{ 
                  width: '40px',
                  height: '40px',
                  margin: '0 auto 12px',
                  borderRadius: '8px',
                  backgroundColor: '#f3e8ff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Globe style={{ width: '24px', height: '24px', color: '#9333ea' }} />
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: '#1f2937', marginBottom: '8px', margin: '0' }}>
                GLOBAL ESPs
              </h3>
            </div>

            {/* Subtitle */}
            <p style={{ fontSize: '14px', fontWeight: '600', color: '#374151', textAlign: 'center', marginBottom: '24px' }}>
              Convenient, but Not India-Optimized
            </p>

            {/* Bullet Points */}
            <div style={{ marginBottom: '24px' }}>
              {/* Bullet 1 */}
              <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', alignItems: 'flex-start' }}>
                <AlertTriangle style={{ width: '20px', height: '20px', color: '#a855f7', flexShrink: 0, marginTop: '2px' }} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '2px', margin: '0 0 2px 0' }}>
                    Shared IP Pools
                  </p>
                  <p style={{ fontSize: '12px', fontWeight: '400', color: '#4b5563', margin: '0' }}>
                    Variable deliverability as IPs are shared
                  </p>
                </div>
                <Network style={{ width: '24px', height: '24px', color: '#c084fc', flexShrink: 0, marginLeft: '8px' }} />
              </div>

              {/* Bullet 2 */}
              <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', alignItems: 'flex-start' }}>
                <AlertTriangle style={{ width: '20px', height: '20px', color: '#a855f7', flexShrink: 0, marginTop: '2px' }} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '2px', margin: '0 0 2px 0' }}>
                    Offshore Data Centers
                  </p>
                  <p style={{ fontSize: '12px', fontWeight: '400', color: '#4b5563', margin: '0' }}>
                    Data stored outside of India
                  </p>
                </div>
                <Cloud style={{ width: '24px', height: '24px', color: '#c084fc', flexShrink: 0, marginLeft: '8px' }} />
              </div>

              {/* Bullet 3 */}
              <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', alignItems: 'flex-start' }}>
                <AlertTriangle style={{ width: '20px', height: '20px', color: '#a855f7', flexShrink: 0, marginTop: '2px' }} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '2px', margin: '0 0 2px 0' }}>
                    Limited Local Focus
                  </p>
                  <p style={{ fontSize: '12px', fontWeight: '400', color: '#4b5563', margin: '0' }}>
                    Generic support, not tailored for India
                  </p>
                </div>
                <Headphones style={{ width: '24px', height: '24px', color: '#c084fc', flexShrink: 0, marginLeft: '8px' }} />
              </div>

              {/* Bullet 4 */}
              <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                <AlertTriangle style={{ width: '20px', height: '20px', color: '#a855f7', flexShrink: 0, marginTop: '2px' }} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '2px', margin: '0 0 2px 0' }}>
                    High Recurring Costs
                  </p>
                  <p style={{ fontSize: '12px', fontWeight: '400', color: '#4b5563', margin: '0' }}>
                    Costs increase as message volume grows
                  </p>
                </div>
                <Coins style={{ width: '24px', height: '24px', color: '#c084fc', flexShrink: 0, marginLeft: '8px' }} />
              </div>
            </div>

            {/* Architecture Diagram */}
            <div style={{ marginTop: '24px', paddingTop: '24px', borderTop: '1px solid #e9d5ff' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginBottom: '8px', flexWrap: 'wrap' }}>
                {/* Box 1 - Send */}
                <div style={{ textAlign: 'center' }}>
                  <div style={{ 
                    width: '32px', 
                    height: '24px', 
                    backgroundColor: '#e9d5ff',
                    border: '2px solid #c084fc',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '4px'
                  }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#6b21a8" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                      <circle cx="12" cy="7" r="4"/>
                    </svg>
                  </div>
                  <p style={{ fontSize: '7px', fontWeight: '500', color: '#4b5563', margin: '0' }}>Send</p>
                </div>

                {/* Arrow */}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#c084fc" strokeWidth="2">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>

                {/* Box 2 - Global ESP */}
                <div style={{ textAlign: 'center' }}>
                  <div style={{ 
                    width: '40px', 
                    height: '28px', 
                    backgroundColor: '#c084fc',
                    border: '2px solid #a855f7',
                    borderRadius: '4px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    marginBottom: '4px'
                  }}>
                    <p style={{ fontSize: '7px', fontWeight: '700', color: '#581c87', margin: '0', lineHeight: '1' }}>Global</p>
                    <p style={{ fontSize: '6px', fontWeight: '400', color: '#6b21a8', margin: '0', lineHeight: '1' }}>ESP</p>
                    <div style={{ 
                      position: 'absolute', 
                      top: '4px', 
                      left: '4px', 
                      width: '10px', 
                      height: '10px', 
                      backgroundColor: '#60a5fa', 
                      borderRadius: '50%' 
                    }} />
                  </div>
                  <p style={{ fontSize: '7px', fontWeight: '500', color: '#4b5563', margin: '0' }}>US/EU</p>
                </div>

                {/* Long Arrow */}
                <svg width="16" height="12" viewBox="0 0 24 24" fill="none" stroke="#c084fc" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>

                {/* Box 3 - Relay */}
                <div style={{ textAlign: 'center' }}>
                  <div style={{ 
                    width: '28px', 
                    height: '24px', 
                    backgroundColor: '#e9d5ff',
                    border: '2px solid #c084fc',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '4px'
                  }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9333ea" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/>
                      <line x1="2" y1="12" x2="22" y2="12"/>
                      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                    </svg>
                  </div>
                  <p style={{ fontSize: '7px', fontWeight: '500', color: '#4b5563', margin: '0' }}>Relay</p>
                </div>

                {/* Arrow */}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#c084fc" strokeWidth="2">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>

                {/* Box 4 - India */}
                <div style={{ textAlign: 'center' }}>
                  <div style={{ 
                    width: '32px', 
                    height: '24px', 
                    backgroundColor: '#a855f7',
                    border: '2px solid #7e22ce',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    marginBottom: '4px'
                  }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                    <AlertTriangle style={{ 
                      width: '8px', 
                      height: '8px', 
                      color: '#facc15', 
                      position: 'absolute', 
                      top: '-4px', 
                      right: '-4px' 
                    }} />
                  </div>
                  <p style={{ fontSize: '7px', fontWeight: '500', color: '#4b5563', margin: '0' }}>India</p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div style={{ paddingTop: '16px', borderTop: '1px solid #e9d5ff', marginTop: '16px', display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
              <AlertTriangle style={{ width: '16px', height: '16px', color: '#a855f7', flexShrink: 0 }} />
              <p style={{ fontSize: '12px', fontWeight: '400', color: '#374151', margin: '0' }}>
                <span style={{ fontWeight: '600' }}>Generic & global-first,</span> lacks Indian optimization
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}