//   <button id="colorButton">Change Colors</button>

//   #colorButton {
//     margin: 20px auto;
//     display: block;
//     padding: 10px 20px;
//     font-size: 16px;
//     cursor: pointer;
//   }
  
function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }
  
  function applyRandomColors() {
    const boxes = document.querySelectorAll(".box");
  
    boxes.forEach(box => {
      box.style.backgroundColor = getRandomColor();
      box.style.color = getRandomColor();
    });
  }
  
  document.addEventListener("DOMContentLoaded", () => {
    applyRandomColors(); // Initial load
  
    document.getElementById("colorButton").addEventListener("click", () => {
      applyRandomColors(); // On button click
    });
  });

  
