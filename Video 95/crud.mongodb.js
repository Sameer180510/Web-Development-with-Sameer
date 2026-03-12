//  CRUD Operation
use("CrudDb")

// console.log(db)

// Create 
db.createCollection("courses")

// db.courses.insertOne({
//     name: "Sameer's Web dev Course",
//     price: 150,
//     assignment: 18,
//     projects: 45
// })

// db.courses.insertMany([
//     {
//         "name": "Sameer's Web dev Course",
//         "price": 150,
//         "assignment": 18,
//         "projects": 45
//     },
//     {
//         "name": "Aisha's Python Bootcamp",
//         "price": 120,
//         "assignment": 20,
//         "projects": 30
//     },
//     {
//         "name": "Raj's Data Science Mastery",
//         "price": 200,
//         "assignment": 25,
//         "projects": 40
//     },
//     {
//         "name": "Nina's UI/UX Design Course",
//         "price": 130,
//         "assignment": 15,
//         "projects": 25
//     },
//     {
//         "name": "Leo's Machine Learning Track",
//         "price": 220,
//         "assignment": 30,
//         "projects": 50
//     },
//     {
//         "name": "Fatima's Full Stack Program",
//         "price": 180,
//         "assignment": 22,
//         "projects": 38
//     },
//     {
//         "name": "Ken's Java Developer Path",
//         "price": 140,
//         "assignment": 19,
//         "projects": 28
//     },
//     {
//         "name": "Sophie's ReactJS Course",
//         "price": 160,
//         "assignment": 17,
//         "projects": 35
//     },
//     {
//         "name": "Daniel's Cybersecurity Essentials",
//         "price": 190,
//         "assignment": 23,
//         "projects": 42
//     },
//     {
//         "name": "Mei's Cloud Computing Guide",
//         "price": 210,
//         "assignment": 21,
//         "projects": 39
//     }
// ]
// )


// Read
let a = db.courses.find({ price: 150 })
// console.log(a)
// console.log(a.toArray())

let b = db.courses
// .count() is deprecated; use .countDocuments().
// console.log(b.count()) // It works but it is deprecated, so Do not use it
// console.log(b.countDocuments()) // Count all documents

// .toArray() is used on cursor objects (like from find()), not on the collection directly.
// console.log(b.toArray()) // This line will throw an error: 
// Because b is a collection, not a cursor. You can't call .toArray() on a collection object.

// We need to call .find() first, which returns a cursor, and then use .toArray()
// console.log(b.find().toArray())


// let c = db.courses.findOne({ price: 150 })
// console.log(c)



// // Update
//  Syntax ({<old_value>, {$set: {new_value}}})
// db.courses.updateOne({ price: 150 }, { $set: { price: 264 } })

// db.courses.updateMany({ price: 150 }, { $set: { price: 264 } })


// Delete
// db.courses.deleteOne({ price: 264 })

db.courses.deleteMany({ price: 264 })

//  Syntax ({<old_value>, {$set: {new_value}}})


// https://www.mongodb.com/docs/manual/reference/operator/query/