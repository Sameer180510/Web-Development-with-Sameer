const adjectives = "Crazy Amazing Fire";
const shopNames = "Engine Foods Garments";
const suffixes = "Bros Limited Hub";

function getRandomWord(str) {
    let wordCount = 1;
    for (let i = 0; i < str.length; i++) {
        if (str[i] === " ")
            wordCount++;
    }
    let randomIndex = Math.floor(Math.random() * wordCount);

    let currentWord = ""
    let count = 0;
    let isCollecting = false;

    for (let i = 0; i < str.length; i++) {
        if (str[i] === " " || i === str.length) {
            count++;
            isCollecting = false;
        }
        else if (count === randomIndex) {
            currentWord += str[i];
            isCollecting = true;
        }
    }
    return currentWord;
}


let businessName = getRandomWord(adjectives) + " " + getRandomWord(shopNames) + " " + getRandomWord(suffixes);

console.log("Generated Business Name: " + businessName);