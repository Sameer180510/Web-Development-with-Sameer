// console.log("Hey Sam D2 you are nice")
// console.log("Hey Sam D2 you are a very good guy")
// console.log("Hey Sam D2 you are sweet person")
// console.log("Hey Sam D2 you are cricket lover")

function nice(name) {
    console.log("Hey " + name + " you are nice")
    console.log("Hey " + name + " you are a very good guy")
    console.log("Hey " + name + " you are sweet person")
    console.log("Hey " + name + " you are cricket lover")
}

// nice("Sam")
// nice("Sam D2")

function sum(a , b , c=10) {
    // console.log(a + b)
    console.log(a, b, c)
    return a + b + c
}

// sum(18 , 7)
result1 = sum(18)
result2 = sum(45 , 63)
result3 = sum(31 , 17, 3)

console.log("Sum of these number is: ", result1)
console.log("Sum of these number is: ", result2)
console.log("Sum of these number is: ", result3)

const func1 = (value)=>{
    console.log("I am an arrow function",value)
}

func1(56)
func1(67)
func1(32)
func1(231)