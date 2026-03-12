// const { createServer } = require('node:http');

// const hostname = '127.0.0.1';
// const port = 3000;

// const server = createServer((req, res) => {
//   res.statusCode = 200;
// //   res.setHeader('Content-Type', 'text/plain');
//   res.setHeader('Content-Type', 'text/html');
// //   res.end('Hello World 2 sameer');
//   res.end('<h1>Hello World 2 sameer</h1>');
// });

// server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
// });


const express = require('express')
const app = express()
const port = 3000

app.use(express.static('public'))


// app.get or app.post or app.put or app.delete( path, handeler)
app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/about', (req, res) => {
    res.send('About us!')
})

app.get('/contact', (req, res) => {
    res.send('Hello contact me!')
})

app.get('/blog', (req, res) => {
    res.send('Hello blog!')
})

// app.get('/blog/intro-to-js', (req, res) => {
//     // logic to fetch intro to js from the db
//     res.send('Hello intro-to-js!')
// })

// app.get('/blog/intro-to-python', (req, res) => {
//     // logic to fetch intro to python from the db
//     res.send('Hello intro-to-python!')
// })


app.get('/blog/:slug', (req, res) => { // Making only one variable here
    // logic to fetch {slug} from the db

    // for this URL: http://127.0.0.1:3000/blog/intro-to-Cricket?mode=dark&region=in
    // console.log(req)

    // .params variable leke aayega
    // .query question mark(?) ke bad ki chiz leke aayega
    console.log(req.params) // output will be { slug: 'intro-to-Cricket' }
    console.log(req.query) // output will be { mode: 'dark', region: 'in' }

    res.send(`Hello ${req.params.slug}`)
})

// app.get('/blog/:slug/:second', (req, res) => { //Making two variable here
//     // logic to fetch {slug} from the db
//     res.send(`Hello ${req.params.slug} and  ${req.params.second}`)
// })

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}/`);
})
