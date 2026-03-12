console.log("Sameer")

let boxes = document.getElementsByClassName("box")
console.log(boxes)

// Only 3rd element will get yellow background color
console.log(boxes[2].style.backgroundColor = "yellow")

// Only element whose id is red-box will get red background color
console.log(document.getElementById("red-box").style.backgroundColor = "red")

// Only very first element will get pink background color
console.log(document.querySelector(".box").style.backgroundColor="pink")

// It will apply green background color to all element 
document.querySelectorAll(".box").forEach(e=>{
    console.log(e)
    e.style.backgroundColor="green"
})

// Get all elements of passed tag name 
console.log(document.getElementsByTagName("div"))

let e = document.getElementsByTagName("div")

//  Returns true if selector matches
console.log(e[4].matches("#red-box"))

//  Returns false if selector does not matches
console.log(e[3].matches("#red-box"))

console.log(e[3].closest("#red-box"))

console.log(e[3].closest(".container"))

console.log(e[3].closest("html"))

console.log(document.querySelector(".container").contains(e[2]))

console.log(document.querySelector(".container").contains(document.querySelector(".container")))

console.log(document.querySelector(".container").contains(e[0]))

console.log(document.querySelector(".container").contains(document.querySelector("body")))

console.log(document.querySelector("body").contains(document.querySelector(".container")))