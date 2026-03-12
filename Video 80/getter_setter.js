class User {

    constructor(name) {
        // invokes the setter
        this.name = name;
    }

    get name() {
        return this._name;
    }

    set name(value) {
        if (value.length < 4) {
            console.log("Name is too short.");
            return;
        }
        this._name = value;
    }

}

let user = new User("Manish");
console.log(user.name); // Manish

// user =  new user("Sam") // Name is too short.
// user.name = "Sam" // Name is too short.
// console.log(user) 

user.name = "Sameer" // Sameer
console.log(user.name)