const http = require('http');
const querystring = require('querystring');

const server = http.createServer((req, res) => {
    if (req.url === '/login' && req.method === 'POST') {
        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            const userData = querystring.parse(body);
            
            const { name, email, password } = userData;
            console.log("--- POST Data Received ---");
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(`
                <h1>Login Successful (POST)</h1>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Password:</strong> ${password}</p>
            `);
        });
    } else {
        res.writeHead(404);
        res.end('Not Found');
    }
});

server.listen(3000, () => {
    console.log('POST Server running at http://localhost:3000/');
});