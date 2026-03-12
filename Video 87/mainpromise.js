import fs from "fs/promises"

let a = await fs.readFile("sam.txt")

let b = await fs.writeFile("sam3.txt", "\n\n\n\n\n\n\nThis is amazing file")

let c = await fs.appendFile("sam.txt", "\n\n\n\n\n\n\nThis is amazing file")

// console.log(a.toString(),b)
console.log(a.toString(),b)