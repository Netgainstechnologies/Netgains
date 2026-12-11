import { useState } from 'react';

interface DebugPartnerPageProps {
  onNavigate: (page: string) => void;
}

export function DebugPartnerPage({ onNavigate }: DebugPartnerPageProps) {
  const [testResult, setTestResult] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [applications, setApplications] = useState<any[]>([]);

  const testSubmission = async () => {
    setIsLoading(true);
    setTestResult('Testing submission...\n\n');
    
    try {
      const { projectId, publicAnonKey } = await import('/utils/supabase/info');
      
      const testData = {
        companyName: 'Test Company ' + Date.now(),
        contactName: 'Test Contact',
        email: 'test@example.com',
        phone: '+1234567890',
        website: 'https://test.com',
        partnerType: 'Reseller',
        region: 'North America'
      };
      
      setTestResult(prev => prev + 'Submitting test data:\n' + JSON.stringify(testData, null, 2) + '\n\n');
      
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-db37aaf0/partner-applications`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`
          },
          body: JSON.stringify(testData)
        }
      );

      const result = await response.json();
      
      setTestResult(prev => prev + `Response Status: ${response.status}\n\n`);
      setTestResult(prev => prev + 'Response Data:\n' + JSON.stringify(result, null, 2) + '\n\n');
      
      if (response.ok) {
        setTestResult(prev => prev + '✅ Submission successful!\n\n');
        
        // Now try to fetch it back
        setTestResult(prev => prev + 'Fetching all applications...\n\n');
        
        const getResponse = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-db37aaf0/partner-applications`,
          {
            method: 'GET',
            headers: {
              'Authorization': `Bearer ${publicAnonKey}`
            }
          }
        );
        
        const getResult = await getResponse.json();
        setTestResult(prev => prev + 'GET Response:\n' + JSON.stringify(getResult, null, 2) + '\n\n');
        
        if (getResult.applications && getResult.applications.length > 0) {
          setTestResult(prev => prev + `✅ Found ${getResult.applications.length} applications in database!\n`);
          setApplications(getResult.applications);
        } else {
          setTestResult(prev => prev + '❌ No applications found in database!\n');
        }
      } else {
        setTestResult(prev => prev + '❌ Submission failed!\n');
      }
      
    } catch (error) {
      setTestResult(prev => prev + '❌ Error: ' + (error instanceof Error ? error.message : String(error)) + '\n');
    } finally {
      setIsLoading(false);
    }
  };

  const testFetch = async () => {
    setIsLoading(true);
    setTestResult('Fetching partner applications...\n\n');
    
    try {
      const { projectId, publicAnonKey } = await import('/utils/supabase/info');
      
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-db37aaf0/partner-applications`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`
          }
        }
      );

      const result = await response.json();
      
      setTestResult(prev => prev + `Response Status: ${response.status}\n\n`);
      setTestResult(prev => prev + 'Response Data:\n' + JSON.stringify(result, null, 2) + '\n\n');
      
      if (result.applications) {
        setTestResult(prev => prev + `✅ Found ${result.applications.length} applications\n`);
        setApplications(result.applications);
      } else {
        setApplications([]);
      }
      
    } catch (error) {
      setTestResult(prev => prev + '❌ Error: ' + (error instanceof Error ? error.message : String(error)) + '\n');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Partner Applications Debug Page</h1>
          <p className="text-gray-600 mb-6">Test the partner registration form submission and database integration</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <button
              onClick={testSubmission}
              disabled={isLoading}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 font-semibold transition-colors"
            >
              {isLoading ? 'Testing...' : '🧪 Test Submit & Fetch'}
            </button>
            
            <button
              onClick={testFetch}
              disabled={isLoading}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 font-semibold transition-colors"
            >
              {isLoading ? 'Fetching...' : '📥 Fetch All Applications'}
            </button>
            
            <button
              onClick={() => onNavigate('admin')}
              className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-semibold transition-colors"
            >
              🎯 Go to Admin Dashboard
            </button>
          </div>
          
          {testResult && (
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-3">Console Output:</h2>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm whitespace-pre-wrap overflow-x-auto max-h-96 overflow-y-auto">
                {testResult}
              </div>
            </div>
          )}
        </div>

        {/* Applications Table */}
        {applications.length > 0 && (
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Applications in Database ({applications.length})
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100 border-b-2 border-gray-300">
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">ID</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Company</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Contact</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Email</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Submitted</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.map((app, index) => (
                    <tr key={app.id || index} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-gray-600 font-mono">{app.id}</td>
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">{app.companyName}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{app.contactName}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{app.email}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${
                          app.status === 'approved' ? 'bg-green-100 text-green-800' :
                          app.status === 'rejected' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {app.status || 'pending'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">
                        {app.submittedAt ? new Date(app.submittedAt).toLocaleString() : 'N/A'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Quick Links */}
        <div className="mt-6 bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
          <h3 className="font-bold text-blue-900 mb-3">Quick Links:</h3>
          <div className="space-y-2 text-blue-800">
            <p>• Partner Registration Form: <button onClick={() => onNavigate('resellerpartner')} className="underline hover:text-blue-600">Go to Form</button></p>
            <p>• Admin Dashboard: <button onClick={() => onNavigate('admin')} className="underline hover:text-blue-600">View Dashboard</button></p>
            <p>• Debug Page: You are here</p>
          </div>
        </div>
      </div>
    </div>
  );
}