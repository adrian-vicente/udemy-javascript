
// Escribir en consola y en el documento. 

console.log("Hola mundo");
document.write('Esto es una prueba');

// Declaración de variables: 

let a = 10, 
    b = 10, 
    c = 10, 
    d = 10,
    x = a + b;

// Imprimnir el resultado por consola

console.log('a', a);
console.log('b', b);
console.log('c', c);
console.log({x}); 

// Trabajar con los estilos de la consola

console.log('%c Mis variables: ' + a, 'color:blue; font-weight: bolder;');

// Trabajar con carácteres (Strings)

let a1 = 'Hola ';
let b1 = 'Spiderman';

// Imprimir listado de variables con console.table

console.table({
    a, b, c, d, x, a1, b1
});

// Trabajar con constantes

const saludo = a1 + b1;
console.log({saludo});

// Trabajar con puntos de depuración en el código 

c = 'Hola de nuevo';