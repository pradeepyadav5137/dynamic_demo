const http = require('http');

const server = http.createServer((req, res) => {

    // HOME PAGE
    if (req.url === '/') {
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.write(`
            <html>
            <head>
                <title>Home</title>
            </head>
            <body>
                <h1>🏠 Home Page</h1>
                <p>Welcome to my Dynamic Website 🚀</p>
                <a href="/about">Go to About Page</a>
            </body>
            </html>
        `);
    }

    // ABOUT PAGE
    else if (req.url === '/about') {
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.write(`
            <html>
            <head>
                <title>About</title>
            </head>
            <body>
                <h1>📄 About Page</h1>
                <p>This is a dynamic website hosted on AWS EC2 using Node.js.</p>
                <a href="/">Go to Home Page</a>
            </body>
            </html>
        `);
    }

    // 404 PAGE
    else {
        res.writeHead(404, {'Content-Type': 'text/html'});
        res.write(`
            <html>
            <body>
                <h1>❌ 404 Page Not Found</h1>
                <a href="/">Go Back Home</a>
            </body>
            </html>
        `);
    }

    res.end();
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});