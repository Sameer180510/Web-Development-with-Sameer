let arr = [12, 3, 23, 2, 11, 10, 34, 54, 1, 3, 21]

// newArr = []

// for (let index = 0; index < arr.length; index++) {
//     const element = arr[index];
//     newArr.push(element ** 2)
// }


// using map function
// let newArr = arr.map((e)=>{
//     return e**2
// })

// console.log(newArr)


// using filter function

// const greaterThanTen = (e)=>{
//     if (e > 10){
//         return true
//     }
//     return false
// }

// console.log(arr)
// console.log(arr.filter(greaterThanTen))

// Above code and below code both are same there is no difference 

// console.log(arr)
// console.log(arr.filter((e)=>{
//     if (e > 10){
//         return true
//     }
//     return false
// }))


// using map function

arr2 = [1, 2, 3, 4, 5, 6, 7, 8]

// const red = (a, b)=>{
//     return a+b
// }
// console.log(arr2.reduce(red))

// Above code and below code both are same there is no difference 

console.log(arr2.reduce((a, b)=>{
    return a+b
}))
