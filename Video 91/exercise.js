const fs = require('fs');
const path = require('path');

const folderPath = './Sample downloads'; // Folder to organize
const files = fs.readdirSync(folderPath); // Step 1: Read all files

files.forEach((file) => {
    const ext = path.extname(file).slice(1); // Step 2: Get extension without dot
    if(ext) {
        const folder = path.join(folderPath, ext); // Step 3: Folder path
        if(!fs.existsSync(folder)) { // Step 4: Create folder if it doesn't exist
            fs.mkdirSync(folder);
        }
        const oldPath = path.join(folderPath, file); 
        const newPath = path.join(folder, file);
        fs.renameSync(oldPath, newPath); // Step 5: Move file into folder
    }
});

console.log("Folder organized successfully!");
