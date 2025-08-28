import "dotenv/config";

const BASE_URL = process.env.TEST_URL || 'http://localhost:8080';

const testLogin = async () => {
  try {
    console.log('🔍 Testing login endpoint...');
    console.log('Base URL:', BASE_URL);

    // Test 1: Debug body endpoint
    console.log('\n1. Testing body parsing...');
    const debugResponse = await fetch(`${BASE_URL}/api/debug/body`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ test: 'data', username: 'test' })
    });

    console.log('Debug Response Status:', debugResponse.status);
    const debugData = await debugResponse.json();
    console.log('Debug Response:', debugData);

    // Test 2: Health check
    console.log('\n2. Testing health endpoint...');
    const healthResponse = await fetch(`${BASE_URL}/api/health`);
    console.log('Health Response Status:', healthResponse.status);
    const healthData = await healthResponse.json();
    console.log('Health Response:', healthData);

    // Test 3: Login with admin credentials
    console.log('\n3. Testing login endpoint...');
    const loginResponse = await fetch(`${BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        username: 'admin',
        password: 'admin123'
      })
    });

    console.log('Login Response Status:', loginResponse.status);
    console.log('Login Response Headers:', Object.fromEntries(loginResponse.headers.entries()));
    
    const loginData = await loginResponse.json();
    console.log('Login Response:', loginData);

    if (loginData.success) {
      console.log('✅ Login test successful!');
      
      // Test 4: Test authenticated endpoint
      console.log('\n4. Testing authenticated endpoint...');
      const profileResponse = await fetch(`${BASE_URL}/api/auth/profile`, {
        headers: {
          'Authorization': `Bearer ${loginData.token}`
        }
      });
      
      console.log('Profile Response Status:', profileResponse.status);
      const profileData = await profileResponse.json();
      console.log('Profile Response:', profileData);
      
    } else {
      console.log('❌ Login test failed:', loginData.message);
    }

  } catch (error) {
    console.error('❌ Test failed with error:', error);
    if (error instanceof Error) {
      console.error('Error message:', error.message);
      console.error('Error stack:', error.stack);
    }
  }
};

// Run test if called directly
if (require.main === module) {
  testLogin().then(() => {
    console.log('\n🎉 Test completed');
    process.exit(0);
  }).catch(error => {
    console.error('Test script error:', error);
    process.exit(1);
  });
}

export { testLogin };
