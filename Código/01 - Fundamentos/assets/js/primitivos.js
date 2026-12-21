
let nombre = "Peter Parker";
console.log( nombre );

nombre = 'Ben Parker';
console.log( nombre );

console.log( typeof nombre);

nombre = 123;
console.log(typeof nombre );

let esMarvel = false;
console.log(typeof esMarvel);

let edad = 33.001;
console.log(`Tipo de dato de la edad: ${typeof edad} y su valor es: ${edad}`);

let superPoder;
console.log( `Tipo de la variable superPoder: ${superPoder}` );

let soyNull = null;
console.log( `Tipo de dato para la variable 'soyNull': ${soyNull}` ); 

let symbol1 = Symbol('a');
let symbol2 = Symbol('a');

console.log( typeof symbol1 );
console.log( typeof symbol2 );

console.log(`¿El símbolo 1 y 2 son iguales? ${symbol1 === symbol2}`);