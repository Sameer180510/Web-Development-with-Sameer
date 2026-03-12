let a = prompt("Enter first number: ")

let b = prompt("Enter second number: ")

// sum = a + b;

sum = parseInt(a) + parseInt(b);

if (isNaN(a) || isNaN(b)) {
    throw SyntaxError("Sorry this is not allowed ")
}

// console.log("The sum is", sum)

// console.log("The sum is", sum * x)


function main() {
    let x = 2

    try {
        console.log("The sum is", sum * x)
        return true
    } catch (error) {
        console.log("Error aa gya bhai !!!")
        return false

        // alert(error.name) // Shows the name of error here it is - 'ReferenceError'
        // alert(error.message) // Shows the error message here it is - "x is not defined"
        // alert(error.stack) // Shows the stack here it is - "ReferenceError: x is not defined"
    }

    
    // console.log("Files are being closed and DB connection is also being closed")
    // Upar vala console.log tab tk hi execute honga jab tak try or catch function me return statement na likha ho 
    // aur agr return likha ho to vo return apne niche ka code execute nhi krta 

    //  Finally ko isiliye use krte hai taki agar hum try or catch block me return statement ko likhe to bhi vo niche ka code chla deta hai 
    finally {
        console.log("Files are being closed and DB connection is also being closed")
    }

}

let c = main()

