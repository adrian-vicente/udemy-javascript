let personaje = {
    nombre: 'Tony Stark',
    codeName: 'Ironman',
    vivo: false,
    edad: 40,
    coords: {
        lat: 34.034,
        long: -118.70
    },
    trajes: ['Mark I', 'Mark V', 'Hulkbuster'],
    direccion: {
        zip: '10880, 90265',
        ubicacion: 'Malibu, California'
    },
    'ultima-pelicula': 'Infinity War'
};

console.log(`Nombre: ${personaje.nombre}`);
console.log({personaje});

console.log(`Nombre del personaje: ${personaje['nombre']}`);
console.log(`Edad: ${personaje.edad} años.`);

console.log(`Coordenadas: ${personaje.coords}`);
console.log(`Latitud y longitud: ${personaje.coords.lat}, ${personaje.coords.long}`);
console.log(`Número de trajes existentes: ${personaje.trajes.length}`);
console.log(`Último traje: ${personaje.trajes[personaje.trajes.length - 1]}`);

const x = 'vivo';
console.log(`¿Está vivo? ${personaje[x]}`);
console.log(`Última película: ${personaje['ultima-pelicula']}`);

// Más detalles de los objetos literales

delete personaje.edad;
console.log({personaje});

personaje.casado = true;

const entriesPares = Object.entries( personaje );
console.log(entriesPares);

Object.freeze( personaje );
personaje.dinero = 100000000;
personaje.casado = false;
personaje.edad = 10;
personaje.direccion.ubicacion = "Costa rica"
console.log(personaje);

const propiedades = Object.getOwnPropertyNames( personaje );
console.log(propiedades);

const valores = Object.values( personaje );
console.log(valores);