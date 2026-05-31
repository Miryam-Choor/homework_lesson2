const fs = require('fs');

readFileAsync = (fileName) => {
    fs.readFile(fileName, 'utf8', (err, data) => {
        if (err) {
            console.error(`שגיאה בקריאת הקובץ '${fileName}':`, err.message);
            return;
        }
        console.log(`File '${fileName}' - Number of characters : ${data.length}`);
    });
}

readFileAsync('long1.txt');
readFileAsync('long2.txt');
readFileAsync('short.txt');

readFileAsync('missing_file.txt'); // File does not exist

console.log("=== This line of code will be printed before the files finish reading! ===");