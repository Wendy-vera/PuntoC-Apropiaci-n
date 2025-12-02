import vaca from 'prompt-sync';
const pollito = vaca();

let nombre = pollito('Ingrese su nombre: ');

console.log(`El nombre de la persona es ${nombre}`)