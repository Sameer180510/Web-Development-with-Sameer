console.log('This is promises');

let prom1 = new Promise((resolve, reject) => {
    let a = Math.random()

    if (a < 0.5) {
        reject("No, Random number was not supporting you! 1")
    }
    else {

        setTimeout(() => {
            console.log("Yes I am done 1")
            resolve("Sameer 1")
        }, 1000);
    }
})

// prom1.then((a) => {
//     console.log(a)
// }).catch((err) => {
//     console.log(err)
// }
// )

let prom2 = new Promise((resolve, reject) => {
    let a = Math.random()

    if (a < 0.5) {
        reject("No, Random number was not supporting you! 2")
    }
    else {

        setTimeout(() => {
            console.log("Yes I am done 2")
            resolve("Sameer 2")
        }, 1000);
    }
})

let prom3 = new Promise((resolve, reject) => {
    let a = Math.random()

    if (a < 0.5) {
        reject("No, Random number was not supporting you! 3")
    }
    else {

        setTimeout(() => {
            console.log("Yes I am done 3")
            resolve("Sameer 3")
        }, 1000);
    }
})

let prom4 = new Promise((resolve, reject) => {
    let a = Math.random()

    if (a < 0.5) {
        reject("No, Random number was not supporting you! 4")
    }
    else {

        setTimeout(() => {
            console.log("Yes I am done 4")
            resolve("Sameer 4")
        }, 1000);
    }
})

let prom5 = new Promise((resolve, reject) => {
    let a = Math.random()

    if (a < 0.5) {
        reject("No, Random number was not supporting you! 5")
    }
    else {

        setTimeout(() => {
            console.log("Yes I am done 5")
            resolve("Sameer 5")
        }, 1000);
    }
})

// let p3 = Promise.any([prom1, prom2,prom3,prom4,prom5])

// p3.then((a) => {
//     console.log(a)
// }
// ).catch((err) => {
//   console.log(err)
// }
// )

// let p3 = Promise.any([prom1, prom2,prom3,prom4,prom5])

// p3.then((a) => {
//     console.log(a)
// }
// ).catch((err) => {
//   console.log(err)
// }
// )

let p3 = Promise.any([prom1, prom2,prom3,prom4,prom5])

p3.then((a) => {
    console.log(a)
}
).catch((err) => {
  console.log(err)
}
)

// let p3 = Promise.any([prom1, prom2,prom3,prom4,prom5])

// p3.then((a) => {
//     console.log(a)
// }
// ).catch((err) => {
//   console.log(err)
// }
// )