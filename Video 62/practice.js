let adjectives = "Crazy Amazing Fire";
let shopNames = "Engine Foods Garments";
let suffixes = "Bros Limited Hub";
function getRandomWord(str) {
    let wordCount = 1; // default at least 1 word
    for (let i = 0; i < str.length; i++) {
        if (str[i] === " ") wordCount++;
    }
    let randomIndex = Math.floor(Math.random() * wordCount);
    let currentWord = "";
    let count = 0;
    for (let i = 0; i < str.length; i++) {
        if (str[i] === " ") {
            count++;
        } else if (count === randomIndex) {
            currentWord += str[i];
        }
    }
    return currentWord;
}
let businessName = getRandomWord(adjectives) + " " +
    getRandomWord(shopNames) + " " + getRandomWord(suffixes);
console.log("Generated Business Name: " + businessName);