//notas que obtuvo el aprendiz en sus evaluaciones
import valor from 'prompt-sync'

const prompt = valor();

let nota1 = prompt("Ingrese la primera nota:");
let nota2 = prompt("Ingrese la segunda nota:");
let nota3 = prompt("Ingrese la tercera nota:");

nota1 = Number(nota1);
nota2 = Number(nota2);
nota3 = Number(nota3);

// suma de las tres notas obtenidas
let suma = nota1 + nota2 + nota3;

// division para sacar el promedio de las notas
let media = suma / 3;

console.log(`Promedio: ${media}`);