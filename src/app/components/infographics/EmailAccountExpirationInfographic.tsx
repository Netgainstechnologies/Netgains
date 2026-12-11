import { ArrowDown, Laptop, Mail, AlertTriangle, UserX, Skull, Hourglass, CheckCircle2 } from 'lucide-react';

export function EmailAccountExpirationInfographic() {
  return (
    <div style={{
      width: '100%',
      display: 'flex',
      justifyContent: 'center',
      padding: '32px 0'
    }}>
      {/* FULLY STANDALONE COMPONENT - No external CSS dependencies */}
      <style>{`
        .email-expiration-standalone * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        
        .email-expiration-standalone *::before,
        .email-expiration-standalone *::after {
          content: none !important;
          display: none !important;
        }
      `}</style>
      
      <div className="email-expiration-standalone" style={{ width: '720px' }}>
        {/* Title */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <p style={{ fontSize: '12px', color: '#4b5563', marginTop: '8px' }}>
            Understanding Email Lifecycle & Deliverability
          </p>
        </div>

        {/* Flowchart Container */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '24px',
          padding: '24px',
          position: 'relative',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          border: '4px solid #e9d5ff'
        }}>
          
          {/* Step 1: Email Account Exists */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
            <div style={{ position: 'relative', width: '256px' }}>
              <div style={{
                position: 'absolute',
                left: '-16px',
                top: '20px',
                backgroundColor: '#ec4899',
                color: 'white',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10,
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                border: '3px solid white',
                fontSize: '16px',
                fontWeight: 'bold'
              }}>
                1
              </div>
              <div style={{
                backgroundColor: '#fce7f3',
                borderRadius: '16px',
                padding: '16px',
                border: '3px solid #f9a8d4',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                  <div style={{
                    backgroundColor: 'white',
                    borderRadius: '50%',
                    padding: '8px',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                    marginBottom: '8px'
                  }}>
                    <Laptop style={{ width: '48px', height: '48px', color: '#db2777', strokeWidth: 2 }} />
                  </div>
                  <h3 style={{ fontSize: '14px', marginBottom: '2px', fontWeight: 'bold' }}>Email Account Exists</h3>
                  <p style={{ fontSize: '10px', color: '#374151' }}>(User is actively using it)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Arrow */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
            <ArrowDown style={{ width: '24px', height: '24px', color: '#a855f7', strokeWidth: 3 }} />
          </div>

          {/* Step 2: Email Becomes Inactive */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
            <div style={{ position: 'relative', width: '288px' }}>
              <div style={{
                position: 'absolute',
                left: '-16px',
                top: '20px',
                backgroundColor: '#9333ea',
                color: 'white',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10,
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                border: '3px solid white',
                fontSize: '16px',
                fontWeight: 'bold'
              }}>
                2
              </div>
              <div style={{
                backgroundColor: '#e9d5ff',
                borderRadius: '16px',
                padding: '16px',
                border: '3px solid #d8b4fe',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                  <div style={{ position: 'relative', marginBottom: '8px' }}>
                    <div style={{
                      backgroundColor: 'white',
                      borderRadius: '50%',
                      padding: '8px',
                      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                    }}>
                      <Mail style={{ width: '48px', height: '48px', color: '#9333ea', strokeWidth: 2 }} />
                    </div>
                    <div style={{
                      position: 'absolute',
                      bottom: '-4px',
                      right: '-4px',
                      backgroundColor: '#eab308',
                      borderRadius: '50%',
                      padding: '4px',
                      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                    }}>
                      <AlertTriangle style={{ width: '20px', height: '20px', color: 'white', strokeWidth: 2.5 }} />
                    </div>
                  </div>
                  <h3 style={{ fontSize: '14px', marginBottom: '2px', fontWeight: 'bold' }}>Email Becomes Inactive / Expires</h3>
                  <p style={{ fontSize: '10px', color: '#374151' }}>Cannot receive emails anymore</p>
                </div>
              </div>
            </div>
          </div>

          {/* Arrow */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
            <ArrowDown style={{ width: '24px', height: '24px', color: '#a855f7', strokeWidth: 3 }} />
          </div>

          {/* Three Branches - Why Does This Happen? */}
          <div style={{ marginBottom: '12px' }}>
            <div style={{ textAlign: 'center', marginBottom: '8px' }}>
              <div style={{
                display: 'inline-block',
                backgroundColor: '#4f46e5',
                color: 'white',
                padding: '4px 16px',
                borderRadius: '9999px',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
              }}>
                <h3 style={{ fontSize: '12px', fontWeight: 'bold' }}>⚡ Why Does This Happen?</h3>
              </div>
            </div>
            
            {/* Branch Lines */}
            <div style={{ position: 'relative', height: '24px', marginBottom: '8px' }}>
              <div style={{
                position: 'absolute',
                top: 0,
                left: '50%',
                width: '4px',
                height: '12px',
                backgroundColor: '#a855f7'
              }}></div>
              <div style={{
                position: 'absolute',
                top: '12px',
                left: '18%',
                right: '18%',
                height: '4px',
                backgroundColor: '#c084fc'
              }}></div>
              <div style={{
                position: 'absolute',
                top: '12px',
                left: '18%',
                width: '4px',
                height: '12px',
                backgroundColor: '#f9a8d4'
              }}></div>
              <div style={{
                position: 'absolute',
                top: '12px',
                left: '50%',
                width: '4px',
                height: '12px',
                backgroundColor: '#c084fc'
              }}></div>
              <div style={{
                position: 'absolute',
                top: '12px',
                right: '18%',
                width: '4px',
                height: '12px',
                backgroundColor: '#fde047'
              }}></div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
              {/* A. Closed by User */}
              <div style={{
                backgroundColor: '#fce7f3',
                borderRadius: '12px',
                padding: '12px',
                border: '3px solid #f9a8d4',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                  <div style={{ position: 'relative', marginBottom: '8px' }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      backgroundColor: '#ec4899',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                    }}>
                      <UserX style={{ width: '24px', height: '24px', color: 'white', strokeWidth: 2.5 }} />
                    </div>
                    <div style={{
                      position: 'absolute',
                      bottom: '-2px',
                      right: '-2px',
                      backgroundColor: '#ef4444',
                      borderRadius: '50%',
                      width: '16px',
                      height: '16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)',
                      border: '1px solid white'
                    }}>
                      <span style={{ color: 'white', fontSize: '8px' }}>✕</span>
                    </div>
                  </div>
                  <h3 style={{ fontSize: '11px', marginBottom: '2px', fontWeight: 'bold' }}>Closed by User</h3>
                  <p style={{ fontSize: '9px', color: '#374151', lineHeight: '1.25' }}>User deleted or closed mailbox</p>
                </div>
              </div>

              {/* B. Deactivated for Abuse */}
              <div style={{
                backgroundColor: '#e9d5ff',
                borderRadius: '12px',
                padding: '12px',
                border: '3px solid #d8b4fe',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: '#9333ea',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '8px',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                  }}>
                    <Skull style={{ width: '24px', height: '24px', color: 'white', strokeWidth: 2.5 }} />
                  </div>
                  <h3 style={{ fontSize: '11px', marginBottom: '2px', fontWeight: 'bold' }}>Deactivated for Abuse</h3>
                  <p style={{ fontSize: '9px', color: '#374151', lineHeight: '1.25' }}>Provider shut it down due to violations</p>
                </div>
              </div>

              {/* C. Dormant / Not Used */}
              <div style={{
                backgroundColor: '#fef9c3',
                borderRadius: '12px',
                padding: '12px',
                border: '3px solid #fde047',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                  <div style={{
                    backgroundColor: 'white',
                    borderRadius: '50%',
                    padding: '6px',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                    marginBottom: '8px'
                  }}>
                    <Hourglass style={{ width: '28px', height: '28px', color: '#ca8a04', strokeWidth: 2 }} />
                  </div>
                  <h3 style={{ fontSize: '11px', marginBottom: '2px', fontWeight: 'bold' }}>Dormant / Not Used</h3>
                  <p style={{ fontSize: '9px', color: '#374151', lineHeight: '1.25' }}>User hasn't logged in for long time</p>
                </div>
              </div>
            </div>
          </div>

          {/* Inactivity Periods */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
            <div style={{
              backgroundColor: '#fef9c3',
              borderRadius: '16px',
              padding: '10px 20px',
              border: '3px solid #fde047',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '8px',
                justifyContent: 'center'
              }}>
                <div style={{
                  backgroundColor: 'white',
                  borderRadius: '50%',
                  padding: '4px',
                  boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)'
                }}>
                  <Hourglass style={{ width: '16px', height: '16px', color: '#ca8a04', strokeWidth: 2 }} />
                </div>
                <span style={{ fontSize: '12px', fontWeight: 'bold' }}>⏱️ Inactivity Periods</span>
              </div>
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '6px',
                fontSize: '10px'
              }}>
                <span style={{
                  backgroundColor: 'white',
                  padding: '4px 12px',
                  borderRadius: '9999px',
                  border: '2px solid #d8b4fe',
                  boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)'
                }}>
                  <span style={{ color: '#7c3aed' }}>AOL:</span> <strong>90 days</strong>
                </span>
                <span style={{
                  backgroundColor: 'white',
                  padding: '4px 12px',
                  borderRadius: '9999px',
                  border: '2px solid #fca5a5',
                  boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)'
                }}>
                  <span style={{ color: '#b91c1c' }}>Gmail:</span> <strong>9 months</strong>
                </span>
                <span style={{
                  backgroundColor: 'white',
                  padding: '4px 12px',
                  borderRadius: '9999px',
                  border: '2px solid #93c5fd',
                  boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)'
                }}>
                  <span style={{ color: '#1e40af' }}>Hotmail:</span> <strong>270 days</strong>
                </span>
                <span style={{
                  backgroundColor: 'white',
                  padding: '4px 12px',
                  borderRadius: '9999px',
                  border: '2px solid #d8b4fe',
                  boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)'
                }}>
                  <span style={{ color: '#7c3aed' }}>Yahoo:</span> <strong>6+ mo</strong>
                </span>
                <span style={{
                  backgroundColor: 'white',
                  padding: '4px 12px',
                  borderRadius: '9999px',
                  border: '2px solid #a5b4fc',
                  boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)'
                }}>
                  <span style={{ color: '#3730a3' }}>BT Yahoo:</span> <strong>150 days</strong>
                </span>
              </div>
            </div>
          </div>

          {/* Converging Lines */}
          <div style={{ position: 'relative', height: '24px', marginBottom: '12px' }}>
            <div style={{
              position: 'absolute',
              bottom: '12px',
              left: '18%',
              width: '4px',
              height: '12px',
              backgroundColor: '#f9a8d4'
            }}></div>
            <div style={{
              position: 'absolute',
              bottom: '12px',
              left: '50%',
              width: '4px',
              height: '12px',
              backgroundColor: '#c084fc'
            }}></div>
            <div style={{
              position: 'absolute',
              bottom: '12px',
              right: '18%',
              width: '4px',
              height: '12px',
              backgroundColor: '#fde047'
            }}></div>
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: '18%',
              right: '18%',
              height: '4px',
              backgroundColor: '#5eead4'
            }}></div>
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: '50%',
              width: '4px',
              height: '12px',
              backgroundColor: '#14b8a6'
            }}></div>
          </div>

          {/* Arrow */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
            <ArrowDown style={{ width: '24px', height: '24px', color: '#0d9488', strokeWidth: 3 }} />
          </div>

          {/* Step 3: Email Sent → Bounces Back */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
            <div style={{ position: 'relative', width: '100%', maxWidth: '448px' }}>
              <div style={{
                position: 'absolute',
                left: '-16px',
                top: '20px',
                backgroundColor: '#0d9488',
                color: 'white',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10,
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                border: '3px solid white',
                fontSize: '16px',
                fontWeight: 'bold'
              }}>
                3
              </div>
              <div style={{
                backgroundColor: '#ccfbf1',
                borderRadius: '16px',
                padding: '16px',
                border: '3px solid #5eead4',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ position: 'relative', flexShrink: 0 }}>
                    <div style={{
                      backgroundColor: 'white',
                      borderRadius: '50%',
                      padding: '8px',
                      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                    }}>
                      <Mail style={{ width: '40px', height: '40px', color: '#0d9488', strokeWidth: 2 }} />
                    </div>
                    <div style={{
                      position: 'absolute',
                      top: '-4px',
                      right: '-4px',
                      backgroundColor: '#ef4444',
                      borderRadius: '50%',
                      width: '20px',
                      height: '20px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                      border: '1px solid white'
                    }}>
                      <span style={{ color: 'white', fontSize: '10px' }}>✕</span>
                    </div>
                  </div>
                  <div>
                    <h3 style={{ fontSize: '14px', marginBottom: '2px', fontWeight: 'bold' }}>Email Sent → Bounces Back</h3>
                    <p style={{ fontSize: '10px', color: '#374151' }}>Mail server replies "Invalid / No Such User"</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Arrow */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
            <ArrowDown style={{ width: '24px', height: '24px', color: '#16a34a', strokeWidth: 3 }} />
          </div>

          {/* Step 4: Hard Bounce → Must Remove */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
            <div style={{ position: 'relative', width: '100%', maxWidth: '448px' }}>
              <div style={{
                position: 'absolute',
                left: '-16px',
                top: '20px',
                backgroundColor: '#16a34a',
                color: 'white',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10,
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                border: '3px solid white',
                fontSize: '16px',
                fontWeight: 'bold'
              }}>
                4
              </div>
              <div style={{
                backgroundColor: '#dcfce7',
                borderRadius: '16px',
                padding: '16px',
                border: '3px solid #86efac',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    backgroundColor: 'white',
                    borderRadius: '50%',
                    padding: '8px',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                    flexShrink: 0
                  }}>
                    <CheckCircle2 style={{ width: '40px', height: '40px', color: '#16a34a', strokeWidth: 2 }} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '14px', marginBottom: '2px', fontWeight: 'bold' }}>Hard Bounce → Must Remove from List</h3>
                    <p style={{ fontSize: '10px', color: '#374151' }}>Expired emails hurt deliverability</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div style={{
            borderTop: '3px solid #e9d5ff',
            paddingTop: '12px',
            display: 'flex',
            justifyContent: 'center',
            gap: '32px'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: '#fefce8',
              padding: '6px 12px',
              borderRadius: '9999px',
              border: '2px solid #fde047',
              boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)'
            }}>
              <Hourglass style={{ width: '16px', height: '16px', color: '#ca8a04', strokeWidth: 2 }} />
              <span style={{ fontSize: '10px', color: '#1f2937' }}>Inactivity Period</span>
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: '#fff7ed',
              padding: '6px 12px',
              borderRadius: '9999px',
              border: '2px solid #fed7aa',
              boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)'
            }}>
              <AlertTriangle style={{ width: '16px', height: '16px', color: '#ea580c', strokeWidth: 2 }} />
              <span style={{ fontSize: '10px', color: '#1f2937' }}>Hard Bounce</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
