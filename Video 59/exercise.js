const prompt = require('prompt-sync')();

let num1 = parseFloat(prompt("Enter first number: "));
let num2 = parseFloat(prompt("Enter second number: "));
let operator = prompt("Enter operation (+, -, *, /): ");

let random = Math.random();

if (random < 0.1) {

    switch (operator) {
        case "+":
            console.log("Faulty Mode Activated! Performing wrong operation...");
            console.log(num1 - num2)
            break;

        case "-":
            console.log("Faulty Mode Activated! Performing wrong operation...");
            console.log(num1 / num2)
            break;

        case "*":
            console.log("Faulty Mode Activated! Performing wrong operation...");
            console.log(num1 + num2)
            break;

        case "/":
            console.log("Faulty Mode Activated! Performing wrong operation...");
            console.log(num1 ** num2)
            break;

        default:
            console.log("Invalid operator")
            break;
    }
}

else {
    switch (operator) {
        case "+":
            console.log(num1 + num2)
            break;

        case "-":
            console.log(num1 - num2)
            break;

        case "*":
            console.log(num1 * num2)
            break;

        case "/":
            console.log(num1 / num2)
            break;

        default:
            console.log("Invalid operator")
            break;
    }
}