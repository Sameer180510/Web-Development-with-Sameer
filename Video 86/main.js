// const { createServer } = require('node:http');

// By using require we import module

// const fs = require("fs")

// fs.readFileSync
// fs.writeFileSync


import http from "http"

const hostname = '127.0.0.1';
const port = 3000;

const server = http.createServer((req, res) => {   //http.createServer() is used here not just createServer()
  res.statusCode = 200;
//   res.setHeader('Content-Type', 'text/plain'); // Gives Plain text
//   res.end('<h1> Hello World </h1>');
  res.setHeader('Content-Type', 'text/html'); // Gives HTML
  res.end('<h1> Hello World </h1>');
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
