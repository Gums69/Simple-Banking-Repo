const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function verifySystem() {
    try {
        console.log('--- Starting System Verification ---');

        // 1. Register User
        const uniqueId = Date.now();
        const user = {
            name: `Test User ${uniqueId}`,
            email: `test${uniqueId}@example.com`,
            password: 'password123'
        };

        console.log('1. Registering User...');
        let res = await axios.post(`${API_URL}/auth/register`, user);
        console.log('   Success! Token received.');
        const token = res.data.token;

        // 2. Get User Profile
        console.log('2. Fetching User Profile...');
        res = await axios.get(`${API_URL}/auth/user`, {
            headers: { 'x-auth-token': token }
        });
        console.log(`   Success! User: ${res.data.name}, Balance: ${res.data.balance}`);

        // 3. Deposit Money
        console.log('3. Depositing $1000...');
        res = await axios.post(`${API_URL}/banking/deposit`, { amount: 1000 }, {
            headers: { 'x-auth-token': token }
        });
        console.log(`   Success! New Balance: ${res.data.balance}`);

        // 4. Withdraw Money
        console.log('4. Withdrawing $200...');
        res = await axios.post(`${API_URL}/banking/withdraw`, { amount: 200 }, {
            headers: { 'x-auth-token': token }
        });
        console.log(`   Success! New Balance: ${res.data.balance}`);

        console.log('--- Verification Complete: ALL TESTS PASSED ---');

    } catch (err) {
        console.error('--- Verification FAILED ---');
        console.error(err.response ? err.response.data : err.message);
    }
}

verifySystem();
