const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingrese la cantidad en kilómetros: ", (km) => {
    let kilometros = parseFloat(km);
    let millas = kilometros * 0.621371;
    console.log(`${kilometros} km equivalen a ${millas.toFixed(2)} millas`);
    rl.close();
});