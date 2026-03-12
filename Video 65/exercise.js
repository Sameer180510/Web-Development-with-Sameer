let num = 5;

let dummy = 1;

for (let i = num; i >= 1; i--) {
    dummy *= i;
}

console.log(`Factorial of ${num} using for loop is: ${dummy}`);