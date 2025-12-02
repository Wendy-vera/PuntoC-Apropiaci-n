//Operacion a resolver → (20 + 10) / 5 + 3 * 2 - 4 * (20 + 10) / 5 + 3 * 2 - 4 * (20 + 10) / 5 + 3 * 2 - 4
//hago las operaciones dentro del parentesis
let paso1 = 20 + 10;
console.log(`Paso 1 Paréntesis: ${paso1}`);

// multiplico 3 * 2 
let paso2 = 3 * 2;
console.log(`Paso 2 Multiplicación: ${paso2}`);

// divido 30 que es resultado del paso uno en 5
let paso3 = paso1 / 5;
console.log(`Paso 3 División: ${paso3}`);

// Sumo los resultados de la multiplicación y la división
let paso4 = paso2 + paso3;
console.log(`Paso 4 Suma: ${paso4}`);

// Le resto 4 al resultado anterior
let resta = paso4 - 4;
console.log(`Paso 5 Resta: ${resta}`);

// El resultado lo elevo al cubo
let resultado = Math.pow(resta, 3);
console.log(`Paso 6 Elevar al cubo: ${resultado}`);

let verificacion = ((20 + 10) / 5 + 3 * 2 - 4) * ((20 + 10) / 5 + 3 * 2 - 4) * ((20 + 10) / 5 + 3 * 2 - 4);

console.log("");
console.log(`Resultado de la operación misteriosa: ${resultado}`);
console.log(`verificacion: ${verificacion}`);