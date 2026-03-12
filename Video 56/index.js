console.log("Hello I am conditional tutorial")

let age = 17;
// let grace = 3

// age += grace

/*
I am
a multiline 
comment
*/


// console.log(age)

// console.log(age + grace)
// console.log(age - grace)
// console.log(age * grace)
// console.log(age / grace)
// console.log(age ** grace)
// console.log(age % grace)

if (age == 18){
    console.log("You can drive");
}

else if (age == 0){
    console.log("Are you kidding? You are not even born");
}

else if (age == 7){
    console.log("Are you kidding? You are just 7 year old");
}

else {
    console.log("You can not drive because you are below 18");
}

a = 7;
b = 18;

let c = a>b ?(a-b) : (b-a)

/*
Translates to :
if (a > b){
    let c = a - b
}

else{
    let c = b - a
}

*/