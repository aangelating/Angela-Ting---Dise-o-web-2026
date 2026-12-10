/*
 OPERADORES COMPARACIÓN 
igual ==
Estrict. Igual === siempre da un resultado true o false en este caso 5=="5"//true se compara si un numero es igual a otro numero aunque los tipos de datos sean distintos. 
No igual != siempre da un resultado true o false. Se compara si un numero es igual al otro caso: 5!="5"// false
Estrict. no igual !== se compara si es estrictamente distinto a otro. 
Mayor que >
Menor que <
Mayor o igual que >=
Menor o igual que <=

*/

/* OPERADORES LÓGICOS se suelen usar con If comprueban dos valores como uno mismo, siempre y cuando ambos valores sean booleanos

AND && compara que se cumplan ambos com true. En el caso en el que uno no sea true, el resultado final será false. Devuelve true y todo es verdadero. 

    let a=true
    let b=true
    //a&&b=true

    let a=true
    let b=false
    //a&&b=false

OR || compara que al menos uno de los dos sea true. Tiene que cumplir una true y dará true. 
    let a=true
    let b=false
    //a||b=true


NOT ! compara que el valor NO sea true, ya que es un operador de negación.  
*/

/* FUNCIONES 

FUNCIÓN NOMBRADA
Es un bloque de codigo que podemos declarar y ejecutar en cualquier momento. 


Para declarar una funcion nombrada utilizaremos la palabra FUNCTION seguida del nombre de la función y los paréntesis. Funciona como IF 

    function nombrefuncion(){
        console.log('Hola')
    } Esto no aparecerá en consola porque solo lo estás declarando


    saludar()  Para invocar tenemos que poner el nombre de la funcion seguide de paréntesis.
    
RETURN es una palabra reservada que se utiliza para devolve un valor de una funcion. Esto nos permite crear funciones flexibles que pueden recibir argumentos y devolver valores. 
*/

function saludar () {
    console.log('Hola')
}

saludar()

/* 
*/

function recibir (nombre) {
    console.log('Hola ,' + nombre)
}

recibir('Pedro')
recibir('María')
recibir('Antonio')


/* 
*/
let pepito 

function bienvenido(nombre, edad, cosa) {
    
    console.log('Hola ,' + nombre)
    let juanito /* juanito solo se puede usar dentro de esta función no podemos referirnos a el fuera. Si se crea una variable fuera con el mismo nombre, si podremos crear una. */
}

bienvenido('Pedro', 30, true)


/* 
Global/local y de bloque
*/


/* FUNCIONES 

FUNCIÓN NOMBRADA
    Porque se le pone u identificador. 

FUNCIOÓN ANÓNIMA
    No se le pone nombre porque se declara en una variable o como argumento de otra función. 

        const nombreFuncion = function ( ){
            //codigo
        }
    
FUNCIONES ARROW 
    Se declaran en una variable o argumento de otra funcion y que utiliza la sintaxis de flecha => aqui estas declarando 

FUNCIONES GENERADORAS 
    function nombreFuncion (){
    codigo
    yield;
    codigo
    yield;
    }

FUNCIONES IIFE Son funciones que se ejecutan automáticamente. Una vez se ejecuta, se pierde. 

    (Function(){
        //codigo
        })();
*/

let nombre = prompt ( 'Tu nombre ')
let edad = prompt ( 'Tu edad')

function nombrada (n, e) {

    console.log (`Tu nombre es ${n}, y tienes ${e} años.`)

    if (nombre == 'Pedro'){
    console.log ('Eres el profesor.')
    } else {
    console.log ('Eres alumno.')
    }
}

nombrada (nombre, edad)

/* OTRA OPCIÓN MÁS LIMPIA

let nombre = prompt ( 'Tu nombre ')
let edad = prompt ( 'Tu edad')

function nombrada (n, e) {

    let mensaje
    if (nombre == 'Pedro'){
    mensaje = 'Eres el profesor.'
    } else {
    mensaje = 'Eres alumno'
    }

    console.log (`Tu nombre es ${n}, y tienes ${e} años. ${mensaje}`)

   
}

nombrada (nombre, edad)


*/

let acoger = ( ) => {console.log('Hola, ' + nombre)}

acoger ('Laura')