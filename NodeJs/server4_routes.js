import http from 'http'
// Create server
const app = http.createServer((req, res) => {

    // Home route
    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html' });

        res.write(`
            <h1>Welcome to Instagram</h1>
            <p>Share your moments with the world!</p>
            <a href="/about">About Us</a>
        `);

        res.end();
    }

    // About route
    else if (req.url === '/about') {
        res.writeHead(200, { 'Content-Type': 'text/html' });

        res.write(`
            <h1>About Instagram</h1>
            <p>Instagram is a social media platform where people
            can share photos, videos and connect with others.</p>
            <a href="/">Go to Home</a>
        `);

        res.end();
    }

    // Invalid route
    else {
        res.writeHead(404, { 'Content-Type': 'text/html' });

        res.write('<h1>404 - Page Not Found</h1>');

        res.end();
    }

});

// Host and Port
const HOST = '127.0.0.1';
const PORT = 3000;

// Start server
app.listen(PORT, HOST, () => {
    console.log(`Instagram server running at http://${HOST}:${PORT}`);
});












