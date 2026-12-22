Listado de comandos o funciones dentro del lenguaje cómo formas de programar más rápido y eficiente. 

## Escribir un mensaje en la consola 

El comando para hacer esto es: console.log('Mensaje'); Esto imprimirá en la consola lo que hay dentro de las comillas. 

## Ejecutar un fichero .js en la terminal 

Se hace utilizando la tecnología de Node.js y se hace con el comando "node ruta/nombre_fichero".

## Cómo hacer comentarios dentro del lenguaje

Se hace añadiendo lo siguiente: "// Texto del comentario". 

## Escribir mensajes en la consola 

Se puede usar: "warn", "log", "info", "error". La sintaxis es la siguiente: console. y el tipo de mensaje. Ideal para mostrar mensajes en la consola.

## Mostrar el nombre de la variable y su valor en la consola 

Para hacer esto se hace añadiendo: {} dentro del mensaje de consola en el script de la aplicación. Ejemplo: console.log({nombreVariable});

## Aplicar estilos en la consola

Sintaxis: console.log('%c Texto y variables', 'estilos css;');. Esto permite implementar estilos css dentro de la propia consola. 

Ejemplo de uso: console.log('%c Resultado de suma: a + b', 'color:red; font-weight: bolder;');

## Mostrar los valores en consola en formato tabla

Se hace utilizando la propiedad console con el método table. Dentro de usan corchetes para indicar el listado de variables. 

Ejemplo de uso: console.table({a, b, c, d, x});

## Ejecutar un código JS dentro de VSC con node

Se puede hacer ejecutando o dándole a la tecla "F5" dentro del fichero js que tenemos abierto en el editor de código.

## ¿Cómo saber el tipo de una variable?

Se hace usando el método typeof. Un ejemplo de uso es: console.log(typeof nombreVariable);

## ¿Cómo recorrer un arreglo? 

Se hace utilizando la función "forEach". Esto irá elemento por elemento definido dentro del array. 

    - Sintaxis de declaración: nombreArray.forEach( (elemento, index, arreglo) => {

        Instrucciones dentro del for each

    } );

Lo que hay entre paréntesis sirve para obtener el elemento, el índice del mismo y el array completo por si se quiere trabajar con él. Podemos darle el nombre que queramos, no afecta en nada. 

## ¿Cómo podemos añadir un nuevo valor a un arreglo? 

Se hace utilizando el método "push". Esto añadirá el valor que se defina al arreglo en la última posición del mismo. 

    - Tener en cuenta que el método devolverá la nueva longitud del array. 
    - Ejemplo de uso: let nuevaLongitud = arr.push('Manzanas');

## ¿Cómo añadir un elemento al principio de un array?

Se hace utilizando el método "unshift". Esto añadirá el nuevo valor al array al inicio del mismo. 

    - Este método también devolverá la nueva longitud del array.
    - Ejemplo de uso: juegos.unshift('GTA VI');

## ¿Cómo podemos eliminar un elemento del array?

Se hace utilizando el método "pop". Si no se indica lo contrario este eliminará el último valor del array. 

    - Devolverá el valor del elemento borrado del array. 
    - Ejemplo de uso: let juegoBorrado = juegos.pop();

## ¿Cómo podemos eliminar un elemento concrecto del array?

Se hace utilizando el método "splice". Esto recibe 2 argumentos, el primero es el punto inicial y el segundo el número de valores que se quiere eliminar. Se debe tener en cuenta que devolverá un nuevo array.

    - Ejemplo de uso: let juegosBorrados = juegos.splice(posicion, 1);
    - El arreglo nuevo que devuelve son los elementos eliminados.

## ¿Cómo obtener la posición de un elemento en el array?

Se hace utilizando el método "indexOf". Se pasa cómo parámetro el valor del elemento que está dentro del array, se devolverá un number con el index del elemento. 

    - Ejemplo de uso: let indexMetroid = juegos.indexOf('Metroid');
    - Cuándo no se encuentra un valor dentro del array devolverá siempre "-1"

## Definir y trabajar con objetos literales 

Son objetos que se definen con "{}" y se caracterizan por trabajar con pares de valores, también conocido cómo clave valor. 

    - Ejemplo de uso: let personaje = {
        nombre: 'Tony Stark'
    };

    - No hay un límite de propiedades dentro del objeto literal.
    - Se recomienda usar el lowerCamelCase dentro del objeto.
    - Para añadir nuevas propiedades se usan las comas.
    - Se pueden añadir arreglos y otros objetos literales dentro de uno.

    - Ejemplo de uso 2: let personaje = {
                            nombre: 'Tony Stark',
                            codeName: 'Ironman',
                            vivo: false,
                            edad: 40,
                            coords: {
                                lat: 34.034,
                                long: -118.70
                            },
                            trajes: ['Mark I', 'Mark V', 'Hulkbuster']
                        };

    - En el navegador los objetos literales se trabajan por órden alfabético. 

Para poder acceder a las propiedades de un objeto literal normalmente se hace usando el punto, por ejemplo: nombreObjeto.propiedadObjeto. Otra forma de hacerlo es la siguiente: nombreObjeto['nombrePropiedad'];

No se recomiendan poner espacios dentro de los objetos literales, en todo caso se podría usar guiones (Que tampoco es muy recomendable), pero si se quiere poner un nombre que pueda incurrir en errores el nombre de la propiedad deberá de ir dentro de comillas. 

## ¿Cómo borrar una propiedad de un objeto literal?

Se hace usando la palabra reservada "delete" delante de la definición del objeto literal indicando la propiedad del mismo. 

    - Ejemplo de uso: delete personaje.edad. Se eliminará la propiedad indicada.

## ¿Cómo transformar un objeto literal dentro de un array?

Se hace utilizando el objeto "Object" para el cuál no se necesita importar nada, junto con la propiedad "entries" y cómo parámetro el nombre del objeto literal. 

Esto lo que hará será definir un arreglo y en cada posición tendrá un arreglo con 2 valores que será los que se definieron en el objeto.

    - Ejemplo de uso: const nombreVariable = Object.entries( nombreArreglo );

## ¿Cómo añadir una nueva propiedad a un objeto literal?

Es tan fácil cómo indicando con un punto el nombre de la nueva propiedad que habrá dentro del objeto literal. 

    - Ejemplo de uso: nombreObjeto.nuevaPropiedad = valor;

## ¿Cómo podemos bloquear un objeto literal? 

Esto se hace para hacer que el objeto sea inmutable y por lo tanto no puede ser modificado ni los valores existentes ni los nuevos que se quieran añadir. 

Se hace utilizando el objeto Object con el método freeze y pasando cómo parámetro el nombre del objeto literal existente.

    - Ejemplo de uso: Object.freeze( nombreObjetoLiteral );
    - Se bloquean las modificaciones, creaciones o eliminaciones.

Solamente se bloquean las entradas directas, si hay otros objetos literales dentro estos todavía pueden ser modificados, se debería indicar otro freeze para evitar que puedan ser modificados. 

    - Ejemplo de uso: personaje.direccion.ubicacion = "Costa rica"
    - Esto sí que funcionaría, si hacemos: Object.freeze(personaje.direccion) dejaría de funcionar.

## ¿Cómo obtener un listado con las propiedades de un objeto literal? 

Se hace utilizando el Objeto "Object" con el método "getOwnPropertyNames" y se le pasa cómo parámetro el nombre del arreglo. 

    - Ejemplo de uso: const nombrePropiedades = personaje.getOwnPropertyNames( objeto );
    - Tendremos un arreglo con el nombre de las propiedades.

## ¿Cómo obtener listado con los valores de un objeto literal? 

Se hace utilizando el Objeto "Object" y el método "values" pasándole cómo parámetro el nombre del objeto literal. 

    - Ejemplo de uso: const values = let values = Object.values( personaje );

## Cómo definir y trabajar con funciones 

Son fragmentos de código que ejecutan una función o instrucciones que suelen ser repetitivas dentro del flujo de ejecución de una aplicación. 

    - Ejemplo básico de definición: function nombre() { código de la función };
    - Para ejecutar una función: nombreFuncion();

En caso de que queramos trabajar las funciones con argumentos se deberá definir en el propio nombre. 

    - Ejemplo de uso: function saludar( nombre ) { código de la función };

Si no se manda un argumento cómo se espera que haga en la función saldrá undefined, para evitar esto se resuelve de la siguiente manera: 

    - Ejemplo de solución: function saludar( nombre = 'Adrián' ) {
        console.log(`Hola ${nombre}`);

    };

Todas las funciones que sean definidas con la palabra "function" tienen un objeto implícito que permite obtener los argumentos que se le envíen estén o no definidos en los argumentos.

    - Ejemplo de uso: function saludar( nombre = 'Adrián Vicente Vera' ) {
        console.log({arguments});
        console.log(`Hola, ${nombre}');
    }

### ¿Cuál es el lugar correcto para definir las funciones? 

Se recomienda definir las funciones arriba del llamado de las mismas, queda raro llamarlas antes de su definición. Está claro que JS hace un leído rápido y encontrará la función, aún así se pueden incurrir en errores. 

Cómo curiosidad si se usa en var el mismo nombre que en la definición de una variable este sobreescribirá el contenido de la función, se debe tener en cuenta.

### ¿Cómo trabajar con funciones anónimas? 

Primero, son funciones que se definen sin un nombre, se suelen usar para proteger código normalmente o resolver algo rápido. 

    - Ejemplo de uso: const saludar2 = function() => {
        console.log('Hola mundo 2');

    };

## Trabajar con funciones de flecha o lambda functions

Son funciones que se definen dentro de variables o ejecutadas automáticamente, pueden trabajarse con let o const. Son más eficientes que las funciones tradicionales y evitan problemas con el objeto especial "dist".

    - Ejemplo de uso básico: let saludar = ( nombre = 'Adrián Vicente Vera' ) => {
        console.log(`Hola ${nombre}`);
    };

Las funciones de flecha si solamente tienen una instrucción de código se pueden resumir de la siguiente manera:

    - Ejemplo de uso: const sumar = (a, b) => a + b;

Si existe el caso en el que tenemos una sola línea de instrucción que tiene que devolver algo "return" para que lo haga se deberá de poner entre paréntesis. 

    - Ejemplo de uso: const crearPersona = (nombre, apellido) => ({nombre, apellido});
    - Esta función devolverá un objeto literal con los parámetros pasados a la función.

Cuándo se quiere obtener todos los argumentos que se le pasen cómo parámetro a una función de flecha se debe usar el parámetro rest. 

    - Ejemplo de uso: const imprimeArgumentos = (...args) => {
        console.log( args );
    }

    - No pueden haber más parámetros detrás del parámetro rest. Delante no hay problema.
    - Ejemplo de uso 2: const imprimeArgumentos = (edad, ..args) {
        console.log({edad, args});
    }

    - Importante tener en cuenta que si se indica un argumento delante del parámetro rest este no se tendrá en cuenta en la obtención de los mismos ya que se indicó por separado.

## ¿Cómo asignar a variables los valores de un array / arreglo? 

En la definición de las variables se hará dentro de corchetes y las posiciones de los valores se asignarán a las variables en el órden definido. 

    -
        const obtenerArgumentos = (..args) => ({args});

## ¿Cómo devolver un objeto literal en una función? 

Se debe de indicar un return con las llaves de un objeto literal, algo cómo esto: return { información objeto }.

    - Ejemplo de uso: return {
        propiedad1: valor1
        propiedad2: valor2
    }

