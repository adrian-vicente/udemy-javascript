let juegos = ['Zelda', 'Mario', 'Metroid', 'Chrono Trigger'];
console.log(`Largo: `, juegos.length);

let primero = juegos[0];
let ultimo = juegos[juegos.length - 1]

console.log(`Primer valor del array: ${primero}`);
console.log(`Último valor del array: ${ultimo}`);

juegos.forEach( (juego, indice, arr) => {
    console.log({juego, indice, arr});
} );

let nuevaLongitud = juegos.push('F-Zero');
console.log(nuevaLongitud);

nuevaLongitud = juegos.unshift('Grand Thef Auto 6');
console.log(nuevaLongitud);

let juegoBorrado = juegos.pop();
console.log({juegoBorrado, juegos});

console.log( juegos );
let posicion = 1;
let juegosBorrados = juegos.splice(posicion, 2);
console.log({ juegosBorrados, juegos});

let metroidIndex = juegos.indexOf('Metroid');
console.log(metroidIndex);