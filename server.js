import http from 'http';
const PORT = process.env.PORT;

const server = http.createServer((req, res) => {
    console.log(req.url);
    console.log(req.method);

    if (req.url === '/') {
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end('<h1>Homepage</h1>');
    } else if (req.url === '/about') {
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end('<h1>About</h1>');
    } else {
        res.writeHead(404, {'Content-Type': 'text/html'});
        res.end('<h1>Not found</h1>');
    }

});

server.listen(PORT, () => {
    console.log( `Server running on ${PORT}`)
})