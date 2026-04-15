const fetch = require('node-fetch');

async function testServer() {
    try {
        console.log('Testing server connection...');
        
        // Test if server is running
        const response = await fetch('http://localhost:5000/api/universities', {
            method: 'GET',
            headers: {
                'Authorization': 'Bearer test-token'
            }
        });
        
        console.log('Server response status:', response.status);
        console.log('Server is running and responding');
        
    } catch (error) {
        console.error('Server connection failed:', error.message);
        console.log('Make sure the server is running with: npm start');
    }
}

testServer();
