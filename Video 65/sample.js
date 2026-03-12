let num = 6; 

let arr = [];

for (let i = 1; i <= num; i++) {
    arr.push(i);
    // console.log(i)
}

let factorialReduce = arr.reduce((acc, val) => acc * val, 1);

console.log(`Factorial of ${num} using reduce is: ${factorialReduce}`);