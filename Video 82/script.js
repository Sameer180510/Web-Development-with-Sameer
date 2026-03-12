async function sleep() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(45)
        }, 1000);
    })
}

// let a = await sleep()
// let b = await sleep()
// console.log(a)
// console.log(b)


(async function main() {

    // let a = await sleep()
    // console.log(a)
    // let b = await sleep()
    // console.log(b)

    // Destructuring
    // let x, y = [18, 7]
    // console.log(x, y)

    // let [x, y] = [18, 7]
    // console.log(x, y)

    // let [a, b] = [18, 7, 45]
    // console.log(a, b)

    // let [p, q, ...rest] = [18, 7, 45, 63, 31, 10]
    // console.log(p,q,rest)

    // let [p, q, rest] = [18, 7, 45, 63, 31, 10]
    // console.log(p,q,rest)

    // Destructuring on objects
    // let obj = {
    //     a: "Sam",
    //     b: "D2",
    //     c: 64
    // }

    // let { a, b } = obj
    // console.log(a, b)

    // let { a, b } = obj
    // // console.log(a, b,  c) // It will show an error like this "ReferenceError: c is not defined"

    // // Spread syntax
    // function sum(a, b, c) {
    //     return a + b + c;
    // }

    // let arr = [18, 7, 45]
    // console.log(arr[0] + arr[1] + arr[2])
    
    // console.log(sum(...arr)) // ...arr ka mtlb arr ko khol do yani arr ki value ko spread kr do
    // console.log(sum(arr[0], arr[1], arr[2]))
    
    // Special Case
    // let arr = [18, 7, 45]
    // let obj = {...arr}
    // console.log(obj) // {0: 18, 1: 7, 2: 45}

    // console.log(sum(...arr))

    // Quick Quiz
    // const a= "The "
    // const b= "No"

    // c= {a,b}
    // console.log(c)

    // Hoisting
    // console.log(a1)
    var a1 = 18; // undefined 
    
    // let a1 = 18; // ReferenceError: Cannot access 'a1' before initialization

    // Note: There is not hoisting in "let" and "const"so if we declare something with them and print them before initilization we will get an error
    // Hoisting worked only with "var"  
})()

// console.log(a1) // ReferenceError: a1 is not defined

// var a1 = 18; // undefined 
// console.log(a1) // ReferenceError: a1 is not defined
