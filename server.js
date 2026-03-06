import http from 'http';
const PORT = 8000;

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'text/html');
    res.statusCode = 200;
    res.end('<h1>***Hello world!***</h1>');
});

server.listen(PORT, () => {
    console.log( `Server running on ${PORT}`)
})