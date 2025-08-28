import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function LoginTest() {
  const [testResults, setTestResults] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  const addResult = (message: string) => {
    setTestResults(prev => [...prev, `${new Date().toISOString()}: ${message}`]);
  };

  const testLoginFlow = async () => {
    setIsRunning(true);
    setTestResults([]);
    
    try {
      addResult('🔍 Starting login flow test...');

      // Test 1: Health check
      addResult('1. Testing health endpoint...');
      try {
        const healthResponse = await fetch('/api/health');
        addResult(`Health status: ${healthResponse.status}`);
        const healthData = await healthResponse.text(); // Use text() first to see raw response
        addResult(`Health response: ${healthData}`);
      } catch (error) {
        addResult(`❌ Health check failed: ${error}`);
      }

      // Test 2: Debug body endpoint
      addResult('2. Testing body parsing...');
      try {
        const debugResponse = await fetch('/api/debug/body', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ test: 'data' })
        });
        addResult(`Debug body status: ${debugResponse.status}`);
        const debugData = await debugResponse.text();
        addResult(`Debug body response: ${debugData}`);
      } catch (error) {
        addResult(`❌ Debug body test failed: ${error}`);
      }

      // Test 3: Raw login request
      addResult('3. Testing raw login request...');
      try {
        const loginResponse = await fetch('/api/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            username: 'admin',
            password: 'admin123'
          })
        });

        addResult(`Login status: ${loginResponse.status}`);
        addResult(`Login headers: ${JSON.stringify(Object.fromEntries(loginResponse.headers.entries()))}`);
        
        // Check content type before parsing
        const contentType = loginResponse.headers.get('content-type');
        addResult(`Content-Type: ${contentType}`);

        if (contentType && contentType.includes('application/json')) {
          const loginData = await loginResponse.json();
          addResult(`Login data: ${JSON.stringify(loginData)}`);
          
          if (loginData.success) {
            addResult('✅ Login successful!');
          } else {
            addResult(`❌ Login failed: ${loginData.message}`);
          }
        } else {
          const responseText = await loginResponse.text();
          addResult(`❌ Non-JSON response: ${responseText}`);
        }

      } catch (error) {
        addResult(`❌ Login request failed: ${error}`);
        if (error instanceof Error) {
          addResult(`Error details: ${error.message}`);
          addResult(`Error stack: ${error.stack?.slice(0, 500)}`);
        }
      }

    } catch (globalError) {
      addResult(`❌ Global test error: ${globalError}`);
    } finally {
      setIsRunning(false);
      addResult('🎉 Test completed');
    }
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>Login Flow Test</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button 
          onClick={testLoginFlow} 
          disabled={isRunning}
          className="w-full"
        >
          {isRunning ? 'Running Tests...' : 'Run Login Test'}
        </Button>
        
        {testResults.length > 0 && (
          <div className="bg-gray-100 p-4 rounded-lg max-h-96 overflow-y-auto">
            <h3 className="font-semibold mb-2">Test Results:</h3>
            <pre className="text-sm whitespace-pre-wrap">
              {testResults.join('\n')}
            </pre>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
