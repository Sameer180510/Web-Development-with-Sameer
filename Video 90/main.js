const express = require('express')
const app = express()
const hostname = '127.0.0.1';
const port = 3000

const fs = require("fs")

const blog = require('./routes/blog')


app.use('/blog', blog)




// app.use(express.static("public"))

// const myLogger = function (req, res, next) {
//     console.log('LOGGED')
//     next()
//   }

//   app.use(myLogger)

// app.use((request, response, next middleware) 

// Middleware 1 - Logger for our application
app.use((req, res, next) => {
    // console.log('m1')
    // res.send("Hacked by Middleware 1") 
    // next() // agar isko comment kiya to Middleware 2 execute hi nhi honga aur browser kuch response bhi nhi karega

    // console.log(`${Date.now()} is a ${req.method}`)
    console.log(`${new Date().toISOString()} is a ${req.method}`)

    // fs.appendFileSync("logs.txt",`${Date.now()} is a ${req.method}\n`) // Harry bhai code

    // fs.appendFileSync("logs.txt",`${Date().toISOString()} is a ${req.method}\n`) // gives error like TypeError: Date(...).toISOString is not a function 
    // becuase  
    
    fs.appendFileSync("logs.txt",`${Date().toLocaleString()} is a ${req.method}\n`) // Updatated for better human-readable.

    console.log(req.headers)
    req.sam="I am Sam  D2";
    next()
})

// Middleware 2
app.use((req, res, next) => {
    console.log('m2')
    
    req.sam="I am Amit  D2";
    next()
})

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/about', (req, res) => {
    // res.send('Hello about!' )
    res.send('Hello about!' + req.sam)
})
app.get('/contact', (req, res) => {
    res.send('Hello contact!')
})

app.listen(port, () => {
    console.log(`Server running at http://${hostname}:${port}/`)
})
