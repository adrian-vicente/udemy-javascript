function saludar( nombre = 'Sin nombre' ) {
    console.log({arguments})
    console.log(`Hola ${nombre}`);
};

const saludar2 = function( nombre ) {
    console.log('Hola ' + nombre);
}

const saludarFlecha = ( nombre = 'Sin nombre enviado' ) => {
    console.log(`Hola ${nombre} desde lamda functions`);
};

saludar('Adrián', 40, true, 'Costa rica');
saludarFlecha('Adrián Vicente Vera');
saludarFlecha();
// saludar2('Adrián');
