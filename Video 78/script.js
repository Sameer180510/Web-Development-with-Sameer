const messages = [
    "Initializing hacking",
    "Reading your files",
    "Password files detected",
    "Sending all passwords and personal files to server",
    "Cleaning up",
    "Teri fielding to set hai beta",
    "Ab to tu gya"
];
function showMessage(message) {
    const terminal = document.getElementById("terminal");
    // Create message line
    let line = document.createElement("div");
    line.textContent = message;
    // Add blinking dots
    let dots = document.createElement("span");
    dots.classList.add("dots");
    line.appendChild(dots);
    terminal.appendChild(line);
}
async function hackingSimulator() {
    for (let msg of messages) {
        // Random delay between 1 - 7 seconds
        let delay = Math.floor(Math.random() * 7000) + 1000;
        await new Promise(resolve => setTimeout(resolve, delay));
        showMessage(msg);
    }
}
// Start simulator
hackingSimulator();
