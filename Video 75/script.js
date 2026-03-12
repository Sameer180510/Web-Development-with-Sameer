alert("wait! 1")
console.log("Sameer is a hacker")
console.log("Sam is a hecker")


setTimeout(() => {
    console.log("I am inside setTimeout")
}, 1000);

setTimeout(() => {
    console.log("I am inside setTimeout 2")
    
}, 0);

console.log("The End")

const fn = () => {
  console.log("Nothing")
  alert("wait! 2")

}


const callback = (arg, fn) => {
    console.log(arg)
    fn()
    alert("wait! 3")
}


const loadScript = (src, callback) => {
    let sc = document.createElement("script");
    sc.src = src;
    sc.onload = callback("Sameer",fn)
    document.head.append(sc)
}

loadScript("https://cdnjs.cloudflare.com/ajax/libs/prism/9000.0.1/prism.min.js", callback)

