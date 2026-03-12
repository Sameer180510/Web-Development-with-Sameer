console.log("Hello World")

console.log(document.body)

// It will show all nodes of body as its child
console.log(document.body.childNodes)

// It shows text node as first child not actual element as a first child 
console.log(document.body.childNodes[0])

// Now it will show actual element node as 2nd child
console.log(document.body.childNodes[1])

// It will show all node (including text node) of 2nd child of body
console.log(document.body.childNodes[1].childNodes)

let cont = document.body.childNodes[1]
console.log(cont)

console.log(cont.firstChild)

console.log(cont.lastChild)

// It shows actual element as first child not text node as a first child 
console.log(cont.firstElementChild)

// It will show actual last element as last child not text node as a last child 
console.log(cont.lastElementChild)

// It will apply inline css on last element child and change background color to yellow
console.log(cont.lastElementChild.style.backgroundColor="yellow")

// It will apply inline css on last element child and change text color to red
console.log(cont.lastElementChild.style.color="red")

// Finding parent element directly
console.log(cont.lastElementChild.parentElement)

// All node of firstElementChild will get  
console.log(document.body.firstElementChild.childNodes)

// Only element node of firstElementChild will get 
console.log(document.body.firstElementChild.children)

// Next sibling element will get 
console.log(document.body.firstElementChild.children[4].nextElementSibling)

// Previous sibling element will get 
console.log(document.body.firstElementChild.children[4].previousElementSibling)

// Previous sibling node (May be text node) will get 
console.log(document.body.firstElementChild.children[4].previousSibling)

// Get parent element of Previous sibling node 
console.log(document.body.firstElementChild.children[4].previousSibling.parentElement)

// Get all element children of body
console.log(document.body.children)

// Get 2nd element children of body
console.log(document.body.children[1])

// Get all rows of 2nd children (i.e. table here) of body 
console.log(document.body.children[1].rows)

// Ye nhi hota sirf .rows hi hota hai isme undefined show karega 
console.log(document.body.children[1].columns)

// Get next element sibling of 2nd children (i.e. table here) of body
console.log(document.body.children[1].nextElementSibling)

// type of document returns object
console.log(typeof(document))

// type of window returns object
console.log(typeof(window))