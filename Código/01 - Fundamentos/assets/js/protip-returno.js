// function crearPersona(nombre, apellido) {
//     return { nombre, apellido };

// };

const crearPersona = (nombre, apellido) => ({nombre, apellido});

const persona = crearPersona('Adrián', 'Vicente Vera');
console.log({persona});


function imprimeArgumentos() {
    console.log({arguments});
};


const imprimeArgumentos2 = (edad, ...args) => {
    return args;
};

const [ casado, vivo, nombre, saludo] = imprimeArgumentos2(10, true, false, 'Adrián', 'Hola');
console.log({casado, vivo, nombre, saludo});

const { apellido: nuevoApellido } = crearPersona('Adrián', 'Vicente');
console.log({ nuevoApellido });

const imprimePropiedades = ( {nombre, codeName, vivo, edad = 0, trajes} ) => {
    console.log({nombre, codeName, vivo, edad, trajes})
};

let tony = {
    nombre: 'Tony Stark',
    codeName: 'Ironman',
    vivo: false,
    edad: 40,
    trajes: ['Mark I', 'Mark V', 'Hulkbuster']
};

imprimePropiedades(tony);

const obtenerArgs = (...args) => ({ args });
const args = obtenerArgs(10, 20, 30, 40, 'Adrián');
console.log({args});