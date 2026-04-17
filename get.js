const http = require('http');
const url = require('url');

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    if (parsedUrl.pathname === '/login' && req.method === 'GET') {
        const { name, email, password } = parsedUrl.query;
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
            <h1>Data Received</h1>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Password:</strong> ${password}</p>
        `);
    } 
});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000/');
});