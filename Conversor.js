const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingrese la cantidad en metros: ", (metros) => {
    let m = parseFloat(metros);
    let cm = m * 100;
    console.log(`${m} metros equivalen a ${cm} centímetros`);
    rl.close();
});