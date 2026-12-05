
// Armel Meinard Y. Cruz
// IV BSIT B
// n4-server
// 12/6/2026

const http = require('http');

const server = http.createServer((req, res) => {
    
    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
            <h1>Welcome to My Server!</h1>
            <p>Name: Armel Meinard Y. Cruz</p>
            <p>Section: IV BSIT B</p>

            <a href="/about">About Me</a><br>
            <a href="/contact">Contact Me</a>
        `);
    }

    else if (req.url === '/about') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
            <h1>About Me</h1>
            <p>I am Armel Meinard Y. Cruz, a BSIT student
            interested in programming, web development,
            and technology.</p>
            <a href="/">Back to Home</a><br>
            <a href="/contact">Contact Me</a>
        `);
    }
    else if (req.url === '/contact') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
            <h1>Contact Me</h1>
            <p>Name: Armel Meinard Y. Cruz</p>
            <p>Email: armel.cruz@broke.dev</p>
            <a href="/">Back to Home</a><br>
            <a href="/about">About Me</a>
        `);
    }

    // Page Not Found
    else {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end(`
            <h1>404 - Page Not Found</h1>
            <p>The page you are looking for does not exist.</p>
            <a href="/">Back to Home</a>
                `);
    }

});

// Start the server
const PORT = 8000;

server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
