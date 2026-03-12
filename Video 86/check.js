// import { a, b, d } from "./mymodule.js"
// import { name } from "./mymodule.js"

// console.log(a, b, d)
// console.log(name)


// import obj from "./mymodule.js"

// console.log(obj)

// import Sameer from "./mymodule.js"

// console.log(Sameer)

const a = require("./mymodule2.js")
console.log(a)
console.log(a, __dirname)
console.log(a, __dirname, __filename)

    //  If we are using common js then node js wrap this in function therefore we automatically get exports,require,module,etc
    (function (exports, require, module, __filename, __dirname) {
        // Module code actually live here
    });