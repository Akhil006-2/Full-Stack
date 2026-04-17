const http = require("http");

const server = http.createServer((req, res) => {

    if (req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.write("<p>"+req.url+"</p>");
        res.end("<h1>Hello World</h1><p>Home Page</p>");
    }

    else if (req.url === "/student") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.write("<p>"+req.url+"</p>");
        res.end("<h1>This is student page</h1>");
    }
    else if (req.url === "/aboutus") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.write("<p>"+req.url+"</p>");
        res.end("<h1>About US</h1>");
    }
    else {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.write("<p>"+req.url+"</p>"); 
        res.end("<h1>404 Not Found</h1>");
    }

});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});