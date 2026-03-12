console.log("This is string tutorial")

let a = "Sameer"

console.log(a)
console.log(a[0])
console.log(a[1])
console.log(a[2])
console.log(a[3])
console.log(a[4])
console.log(a[5])
console.log(a[6])


console.log(a.length)

let real_name = "Sameer"
let friend = "Yash"
console.log("His name is " + real_name + " and his friend name is " +friend)

// Using template literal
console.log(`His name is ${real_name} and his friend name is ${friend}`)

let b =  "Krunal"
// let b =  "Krunalrun"
console.log(b.toUpperCase())
console.log(b.toLowerCase())
console.log(b.length)
console.log(b.slice(1, 5))
console.log(b.slice(1))

console.log(b.replace("run", "7a7"))

console.log(b.concat(a, "Krish"))
console.log(b.concat(a, "Krish", "Ishan"))
console.log(b.concat(a, "Krish", "Ishan", "7"," ",67,"Amit"))

// String in javascript in immutabale , we can not change it
console.log(b)