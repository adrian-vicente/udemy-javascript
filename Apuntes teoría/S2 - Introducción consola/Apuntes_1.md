JS es un lenguaje de programación que se puede ejecutar actualmente "en cualquier lugar", tanto frontend cómo backend. 

# Historia de Javascript

En los años 90 se necesitaba un lenguaje de programación que funcionase del lado del cliente para ejecutar las páginas web. 

Javascript permitió optimizar el funcionamiento en el lado del cliente ahorrando tiempo de uso y mejorando el rendimiento de los servidores, enviando la información más precisa. 

    1. Persona responsable: Brandan Eich.
    2. Javascript lenguaje de programación más usado del mundo.
    3. La primera versión se llamaba "Livescript", acabó llamándose Javascript

Actualmente Javascript se ha extendido y se puede ejecutar tanto del lado del backend cómo el frontend. 

## Diferencia con Java

Que tenga similitud con el nombre "Java" se debe a que este estaba de moda en la época y por puro marketing lo incluyeron en el nombre del producto. 

En el 97 se envío la especificación a ECMA para estandarizar el lenguaje multiplataforma sin importar la empresa que lo utilizase.

Finalmente Javascript es la implementación realizada por Netscape (Empresa fundadora) del estándar ECMAScript (Lenguaje estandarizado).

## Librerías y frameworks de Javascript 

    1. Presentaciones en el navegador: Reveal.js
    2. Aplicaciones móviles: Ionic, React Native y NativeScript
    3. Tecnologías para trabajar con JS: Angular, Vue.js y React. 

## Características del lenguaje 

Cada navegador web tiene una versión de Javascript, esto se debe a que cada uno tiene una implementación del ECMAScript. Por lo tanto puede ser que algunos navegadores no tengan el último estándar implementado. 

    - Se recomienda poner un ";" al final de una instrucción.
    - Todos los ficheros de javascript tienen la extensión '.js'
    - No es bueno mezclar el HTML con el Javascript, usar ficheros siempre.
    - Los scripts es recomendable que vayan al final de la página. 
    - Un comentario no será ejecutado por el intérprete del lenguaje. Se ignora.
    - Si se quiere la mayor integración posible se recomienda trabajar el ES5.
    - Si la constante es de entorno (Global) se deberá poner en mayúscula.
    - Cuándo se crea una variable y no se añade un valor tendrá "undefined"

En caso de que se quiere usar características modernas de JS en versiones viejas de JS se utilizan los polyfills.

Javascript interpreta el código sin espacios, es decir que aunque nosotros los pongamos se "elimina" ese espacio y el código se interpreta cómo si estuviese todo bien juntito.

Normalmente el flujo de ejecución del programa suele ir de manera secuencial, instrucción a delante de instrucción b. 

### Características - ¿Qué son las variables?

Es un contenedor que almacena un valor que será utilizado durante el flujo de uso del programa, se almacena en un valo / lugar de la memoria al que se recurrirá para obtener su valor. 

Pueden ser constantes o variables, sus nombres técnicos para su creación es "let" o "const".

    - El valor de las constantes no se puede modificar. 
    - El valor de los let y var si que pueden cambiar. 

Las variables o constantes que definen en el código del programa se almacenan en el objeto global window, esto permite acceder a ellas desde el navegador. 

Se pueden usar módulos que permiten proteger el código y que no se pueda modificar de manera tan sencilla. 

#### Diferencias entre "let" y "var" 

Son instrucciones que se utilizan para crear o inicializar una variable por primera vez en el programa. La diferencia es que "let" es la forma moderna de crear una variable en el programa. 

Eso no quita que no se pueda seguir utilizando "var", esto se hace debido a que no todos los navegadores no tienen implementada la última versión del ECMAScript.

### Trabajar con puntos de depuración (Breakpoints)

Son puntos que se ponen de manera manual en el editor de código o navegador integrado que permite pausar el flujo de ejecución del programa. Permite evaluar y comprobar el funcionamiento del código. 

    - Se puede trabajar desde el editor de código cómo el navegador.
