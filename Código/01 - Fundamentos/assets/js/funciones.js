function saludar( nombre = 'Sin nombre' ) {
    // console.log({arguments})
    // console.log(`Hola ${nombre}`);
    return [1,2];
};

const saludar2 = function( nombre ) {
    console.log('Hola ' + nombre);
}

const saludarFlecha = ( nombre = 'Sin nombre enviado' ) => {
    console.log(`Hola ${nombre} desde lamda functions`);
};

const saludarFlecha2 = () => {
    console.log('Hola flecha');
}

const retornoSaludar = saludar('Adrián', 40, true, 'Costa rica');
// console.log(retornoSaludar[0], retornoSaludar[1]);

function sumar(a = 0, b = 0) {
    return a + b;
}

// const sumar2 = (a = 0, b = 0) => {
//     return a + b;
// }

const sumar2 = (a = 1, b = 1) => a + b;

console.log(`Resultado de la suma: ${sumar(1, 2)}`);
console.log(`Resultado de función sumar2 : ${sumar2(1, 2)}`);

function getAleatorio() {
    return Math.random();
}

console.log(`Número aleatorio generado: ${getAleatorio()}`);

const getAleatorio2 = () => Math.random();
console.log(`Número aleatorio 'getAleatorio2': ${getAleatorio2()}`);