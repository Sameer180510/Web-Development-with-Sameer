// let obj = {
//     a: 64,
//     b: "Sameer"
// }

// console.log(obj)

// let animal = {
//     eats: true
// };

// let rabbit = {
//     jumps: true
// };

// rabbit.__proto__= animal; // sets rabbit.[[prototype]] = animal  // Its like Inheritance

// console.log(rabbit)

// console.log(rabbit.eats)

// Real game begins now 
// Creating a class

class Animal {
    constructor(name) {
        this.name = name
        console.log("Object is created ...");

    }

    eats() {
        console.log("Kha raha hoon")
    }

    jumps() {
        console.log("Kood raha hoon")
    }
}

console.log(Animal)

let a = new Animal("Khurshid");
console.log(a)
console.log(a.eats)
console.log(a.jumps)
console.log(a.run) // It will show undefined because run() is not created 
console.log(a.name)


class Lion extends Animal {
    constructor(name) {
        super(name) // extends keywords se hum ne parent class ko child class me inherit kr liya but class ke under ke constructor ko access krna hai to super() banana pdta hai vrna error aayega
        console.log("Object is created and he is a lion...");
    }
    eats() {
        console.log("Attitude se Kha raha hoon")
        super.eats() // Super class ke funtions ko bhi access kr skte by using super keyword
    }
}

console.log("")
console.log(Lion)

console.log("")
let l = new Lion("Shera")
console.log(l)

console.log("")
console.log(l.eats)
// console.log(a.eats)

console.log("")
console.log(l.eats())

// Now, instanceof is used to check whether an object belongs to certain class or not
console.log(l instanceof Lion) // Returns ture
console.log(l instanceof Animal) // Returns ture

console.log(a instanceof Lion) // Returns false
console.log(a instanceof Animal) // Returns true
