// https://www.npmjs.com/package/mongodb

import mongoose from "mongoose"
import express from "express"
import { Todo } from "./models/Todo.js"

let conn = await mongoose.connect("mongodb://localhost:27017/")

const app = express()
const port = 3000
const hostname = '127.0.0.1';

app.get('/', (req, res) => {
    // const todo1 = new Todo({ title: "Hey, first todo", desc: "Description of this todo", isDone: false, days: 3 })
    // todo1.save()

    // const todo2 = new Todo({ title: 18, desc: "Description of this todo", isDone: false, days: "Sameer"})
    // todo2.save()  // ValidationError: Todo validation failed: days: Cast to Number failed for value "Sameer" (type string) at path "days"

    // const todo3 = new Todo({ title: "Hey, first todo", desc: "Description of this todo", isDone: false, days: Math.floor(Math.random() * 45 + 63 * Math.random()) })
    // todo3.save()

    const todo4 = new Todo({ desc: "Description of this todo", isDone: false, days: Math.floor(Math.random() * 45 + 63 * Math.random()) })
    todo4.save()

    res.send('Hello World!')
})

app.get('/a', async (req, res) => {
    let todo = await Todo.findOne({})
    console.log(todo)
    res.json({ title: todo.title, desc: todo.desc })
})

app.listen(port, () => {
    console.log(`Server running at http://${hostname}:${port}/`)
})
