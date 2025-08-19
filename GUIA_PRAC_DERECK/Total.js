const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingrese el precio unitario del producto: ", (precio) => {
    rl.question("Ingrese la cantidad de productos: ", (cantidad) => {
        let p = parseFloat(precio);
        let c = parseInt(cantidad);

        let total = p * c;
        console.log(`Precio unitario: $${p}`);
        console.log(`Cantidad: ${c}`);
        console.log(`Costo total: $${total.toFixed(2)}`);
        rl.close();
    });
});