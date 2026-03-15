const http = require('http');

const post = (path, data, token) => {
    return new Promise((resolve, reject) => {
        const payload = JSON.stringify(data);
        const options = {
            hostname: 'localhost',
            port: 3000,
            path: path,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': payload.length
            }
        };
        if (token) {
            options.headers['Authorization'] = `Bearer ${token}`;
        }

        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => resolve({ status: res.statusCode, body: body }));
        });
        req.on('error', (e) => reject(e));
        req.write(payload);
        req.end();
    });
};

const get = (path, token) => {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'localhost',
            port: 3000,
            path: path,
            method: 'GET',
            headers: {}
        };
        if (token) {
            options.headers['Authorization'] = `Bearer ${token}`;
        }

        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => resolve({ status: res.statusCode, body: body }));
        });
        req.on('error', (e) => reject(e));
        req.end();
    });
};

async function runTests() {
    try {
        console.log('--- Phase 1: Login ---');
        const loginRes = await post('/api/v1/auth/login', { username: 'admin', password: 'Password123!' });
        console.log('Status:', loginRes.status);
        console.log('Body:', loginRes.body);

        if (loginRes.status !== 200) throw new Error('Login failed');
        const token = loginRes.body.replace(/"/g, ''); // Extract token from string response

        console.log('\n--- Phase 2: /me ---');
        const meRes = await get('/api/v1/auth/me', token);
        console.log('Status:', meRes.status);
        console.log('Body:', meRes.body);

        console.log('\n--- Phase 3: Change Password ---');
        const cpRes = await post('/api/v1/auth/change-password', { 
            oldpassword: 'Password123!', 
            newpassword: 'NewPassword123!' 
        }, token);
        console.log('Status:', cpRes.status);
        console.log('Body:', cpRes.body);

        console.log('\n--- Phase 4: Login with New Password ---');
        const nLoginRes = await post('/api/v1/auth/login', { username: 'admin', password: 'NewPassword123!' });
        console.log('Status:', nLoginRes.status);
        console.log('Body:', nLoginRes.body);

    } catch (err) {
        console.error('Test failed:', err);
    }
}

runTests();
