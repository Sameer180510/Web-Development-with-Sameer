console.log("Hey this is tutorial 55")

let a = 18;
var b = 7;
var c = "Sameer"
var _a = "Sam D2"  /*It is valid*/
// var 18a = "Sam D2"  /*It is not valid*/

console.log(a + b)
// console.log(a + c + b)
// console.log(a + b + c)
// console.log(a + b + 45)
console.log(b)
console.log(c)
console.log(_a)

console.log(typeof a, typeof b, typeof c)

// const a1 = 18;
// a1 = a1 + 1;
// This is not allowed because a1 is declared as constant 

{
    let a = 44;
    console.log(a)
}

// var is  global while let is code block limited

let x = "Sam D2";
let y= 64;
let z = 4.65;
const p = true;
let q = undefined;
let r = null;

console.log( x, y, z, p, q, r)
console.log( typeof x, typeof y, typeof z, typeof p, typeof q, typeof r)

let o = {
    name : "Sameer",  //{key : value} 
    "Local Address" : "Fetri",   
    "is_handsome" :  false
}

console.log(o)

// now i want to add something in it 
o.roll = 64;
console.log(o)

o.roll = 65;
console.log(o)