console.log(document.querySelector(".box"))

// Get the inner html of .box
console.log(document.querySelector(".box").innerHTML)

console.log(document.querySelector(".container"))

// Get the inner html of .container
console.log(document.querySelector(".container").innerHTML)

// Show the html of .box as text
console.log(document.querySelector(".box").innerText)

// Show the html of .container as text
console.log(document.querySelector(".container").innerText)

// Show the inner html of .container as well as html of .container itself
console.log(document.querySelector(".container").outerHTML)

// Get the tag name of given selector (Applicable on elements only )
console.log(document.querySelector(".container").tagName)

// Get the tag name of given selector (Applicable on all includes text node and comment node also )
console.log(document.querySelector(".container").nodeName)

// Get text content only of given selector
console.log(document.querySelector(".container").textContent)

// Checks whether the element is hidden or not
console.log(document.querySelector(".container").hidden)

// Hide the given selecter from output
// console.log(document.querySelector(".container").hidden=true)

// Change the HTML of given selecter 
console.log(document.querySelector(".box").innerHTML = "I am Sam D2")

// Checks the given selector has given attributes or not
console.log(document.querySelector(".box").hasAttribute("style"))

console.log(document.querySelector(".box").hasAttribute("id"))

console.log(document.querySelector(".container").children[1].hasAttribute("id"))

// Show the given selector has given attributes or not
console.log(document.querySelector(".container").children[1].getAttribute("id"))

console.log(document.querySelector(".box").getAttribute("style"))

// Change the attribute of given seleector
console.log(document.querySelector(".container").setAttribute("style", "display: inline"))

// Get the all atributes of given selector
document.querySelector(".box").attributes

// Remove the attribute from given selector
console.log(document.querySelector(".container").removeAttribute("style"))

// Can edit any website content on own  
// console.log(document.designMode="on")

// Can create any random attribute by using "data-"
// Can access it by using
console.log(document.querySelector(".box").dataset)

// Creating element using JavaScript
// let div = document.createElement("div");
// div.innerHTML = "I have been created by <b> Sam D2 </b>"
// div.setAttribute("class", "created")

// Insert at the end of node
// document.querySelector(".container").append(div)
// Insert at beginning
// document.querySelector(".container").prepend(div)
// Insert before node
// document.querySelector(".container").before(div)
// Insert after node
// document.querySelector(".container").after(div)
// Replace with given node
// document.querySelector(".container").replaceWith(div)

// Creating a variable to insert html
// let cont = document.querySelector(".container")

// Insert HTML into element at the beginning
// cont.insertAdjacentHTML("afterbegin", "<b>Hello I am under the water</b>")
// Insert HTML immidiately before element
// cont.insertAdjacentHTML("beforebegin", "<b>Hello I am under the water</b>")
// Insert HTML immidiately after element
// cont.insertAdjacentHTML("afterend", "<b>Hello I am under the water</b>")
// Insert HTML into element at the end
// cont.insertAdjacentHTML("beforeend", "<b>Hello I am under the water</b>")

// We can insert html, text, element by using insertAdjacentHTML, insertAdjacentText & insertAdjacentElemet

// Remove a node
// console.log(document.querySelector(".box").remove())

// Get list of all class name of given selector
console.log(document.querySelector(".container").classList)

// Shows all class name of given selector
console.log(document.querySelector(".container").className)

// Add a new class
console.log(document.querySelector(".container").classList.add("sameer"))

// Rempve a class
console.log(document.querySelector(".container").classList.remove("sameer"))

// Toggle the class (Like on/off) on hai to off kr do aur off hai to on kr do
// Jitni bar call krege utni bar toggle krega
console.log(document.querySelector(".container").classList.toggle("red"))
