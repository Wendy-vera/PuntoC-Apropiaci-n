// Contador inicial del sitio web
let visitas = 100;

// Visitas adicionales recibidas en el día
let adicionales = 25;

// Visitas que se pierden por un error de registro
let error = 10;

console.log(`Visitas iniciales: ${visitas}`);

// Se le suman los adicionales a la cantidad de visitas
let adicional = visitas + adicionales;

// Se resta la visitas que se perdieron por error
let resta = adicional - error;

// Se duplica la cantidad de vivitas
let total = resta * 2;
console.log(`Cantidad de visitas: ${total}`);