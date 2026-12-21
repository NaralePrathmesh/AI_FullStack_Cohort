import http from 'http';
import url from 'url';

// Parse URL
const result = url.parse('http://localhost:3000/home?name=Prathmesh', true);

console.log(result.pathname);
console.log(result.query);

// Create HTTP server
const app = http.createServer((req, res) => {

    res.writeHead(200, { 'Content-Type': 'text/plain' });

    res.write("Welcome to Node.js Server");

    res.end();
});

// Host and Port
const HOST = '127.0.0.1';
const PORT = 3000;

// Start server
app.listen(PORT, HOST, () => {
    console.log(`Server running at http://${HOST}:${PORT}`);
});















// url - used to fetch url data