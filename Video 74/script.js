let button = document.getElementById("btn")

console.log(button)

// Event on single clicked 
button.addEventListener("click", () => {
    // alert("I was clicked !!!")
    document.querySelector(".box").innerHTML = "<b>Yayy you were single clicked</b> Enjoy your click!"
})

// Event on double clicked 
button.addEventListener("dblclick", () => {
    document.querySelector(".box").innerHTML = "<b>Yayy you were double clicked</b> Enjoy your click!"
})

// Event on right clicked 
button.addEventListener("contextmenu", () => {
    alert("Dont hack us by right clicked please")

})

// Event on any keyboard key is pressed on clicking button 
button.addEventListener("keydown", (e) => {
    console.log(e)
})

// Event on any keyboard key is pressed on complete document 
document.addEventListener("keydown", (e) => {
    console.log(e)
    console.log(e.key,e.keyCode)
})

