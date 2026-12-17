import http from 'node:http' //modulr

http.createServer((req,res) => {
    res.writeHead(200, {'content-type': 'text/plain'})
    res.end("Hello Word!! from node js")
}).listen(8080, () => console.log("server is running on http://localhost:8080"))
