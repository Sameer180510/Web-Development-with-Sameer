const express = require('express')
const blog = require('./routes/blog')
const shop = require('./routes/shop')

// ...

const app = express()
const hostname = '127.0.0.1';
const port = 3000

app.use(express.static('public'))
app.use('/blog', blog)
app.use('/shop', shop)

app.get('/', (req, res) => {
    console.log("Hey its a get request")
    res.send('Hello World 21 !')
})

app.post('/', (req, res) => {
    console.log("Hey its a post request")
    res.send('Hello World post')
})

app.put('/', (req, res) => {
    console.log("Hey its a put request")
    res.send('Hello World put')
})

app.delete('/', (req, res) => {
    console.log("Hey its a delete request")
    res.send('Hello World delete')
})


// It will also work it is just a diffrent syntax it is known as "Chaining of Request"
// app.put('/', (req, res) => {
//     console.log("Hey its a put request")
//     res.send('Hello World put')
// }).delete('/', (req, res) => {
//     console.log("Hey its a delete request")
//     res.send('Hello World delete')
// })

app.get('/index', (req, res) => {
    console.log("Hey its a index")
    // res.send('Hello World index!')
    res.sendFile('templates/index.html', { root: __dirname })
})

app.get('/api', (req, res) => {
    res.json({ a: 1, b: 2, c: 3, d: 4, name : ["Sameer","Manish"]})
})

app.listen(port, () => {
    console.log(`Server running at http://${hostname}:${port}/`)
})
