a = [231, 32, 432, 54, 23, 245]

// for loop
// for (let index = 0; index < a.length; index++) {
//     const element = a[index];
//     console.log(element)
// }

// for each loop
// a.forEach((value, index, arr) => {
//    console.log(value, index, arr) 
// });

// let obj = {
//     a: "Sam D2",
//     b: "Yash",
//     c: 18,
//     d: "Krunal",
//     e: 420
// }


// for in loop
// for (const key in obj) {
//     if (Object.prototype.hasOwnProperty.call(obj, key)) {
//         const element = obj[key];
//         console.log(key, element)
//     }
// }


// for of loop
for (const iterator of a) {
    console.log(iterator)    
}