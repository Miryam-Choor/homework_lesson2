const fs = require('fs');
const startT = Date.now();

try {
    const data1 = fs.readFileSync('long1.txt', 'utf8');
    console.log(`File 'long1.txt' - Number of characters: ${data1.length}`);

    const data2 = fs.readFileSync('long2.txt', 'utf8');
    console.log(`File 'long2.txt' - Number of characters ${data2.length}`);

    const data3 = fs.readFileSync('short.txt', 'utf8');
    console.log(`File 'short.txt' - Number of characters: ${data3.length}`);
}catch (error) {
    console.error("Error during synchronous file reading:", error.message);
}

const endT = Date.now();
const totalTime = endT - startT;
console.log(` Total runtime: ${totalTime} milliseconds`);