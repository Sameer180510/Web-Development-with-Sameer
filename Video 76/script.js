// Settle means resolve or reject
// Resolve means promise has settled successfully
// Reject means promise has not settled successfully

// 1st code
// function getData() {
// Simulate getting data from a server
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(455)
//         },6000);
//     }
//     )
// }
// console.log("Loading Modules")

// console.log("Do something else")

// console.log("Load data")

// let data = getData()

// First approach
// data.then((v) => {
//     console.log(data)

//     console.log("Process Data")

//     console.log("Task 2")
// }
// )


// 2nd Code
// Second approach

// async function getData() {
//     // Simulate getting data from a server
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(455)
//         }, 3000);
//     }
//     )
// }

// Sample 1
// async function getData() {
//     // Simulate getting data from a server
//    fetch('https://jsonplaceholder.typicode.com/todos/1')
//       .then(response => response.json())
//       .then(json => console.log(json))
// }


// Sample 2
// async function getData() {
//     // Simulate getting data from a server
//     let x = fetch('https://jsonplaceholder.typicode.com/todos/1')
//     console.log(x)
//     return 420

// }

// Actual Sample
async function getData() {
    // Simulate getting data from a server
    // let x = await fetch('https://jsonplaceholder.typicode.com/todos/1')
    // let data = await x.json()
    // // let data = await x.text()
    // // console.log(data)
    // return data

    let x = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify({
            title: 'foo',
            body: 'bar',
            userId: 1,
        }),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        },
    })
    let data = await x.json()
    return data

}
async function main() {
    console.log("Loading Modules")

    console.log("Do something else")

    console.log("Load data")

    let data = await getData()

    console.log(data)

    console.log("Process Data")

    console.log("Task 2")
}

main()