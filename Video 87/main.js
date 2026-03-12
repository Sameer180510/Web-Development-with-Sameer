const fs = require("fs")
// const fs = require("fs/promises")

// console.log(fs)

console.log("Starting")

fs.writeFileSync("sam.txt", "Sameer is a good boy")

fs.writeFile("sam2.txt", "Sameer is a good boy 2", () => {
    console.log("done")

    fs.readFile("sam2.txt", (error, data) => {
        // console.log(error,data)
        console.log(error, data.toString())
    })
})


// fs.appendFile("path","data","callback")
fs.appendFile("sam.txt", "fine", (e, d) => {
    console.log(d)
})
console.log("Ending")