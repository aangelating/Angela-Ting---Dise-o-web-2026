let años = 30 
console.log(años)

años = 31
console.log(años)

var edad= 60
console.log(edad)

/* Una variable es un cajón. 
Primero se usa la palabra que activa ciertas funciones de java. 
let 
    (key) nos permite crear el cajon.

    nombre (identificador) es un nombre que le designamos a una variable, funcion o cosa. No esta permitido simbolos que no se encuentren al inicio, al igual que los numeros. 
    = esto es el operador, este otorga un valor a la variable. 
    valor, es lo que uno quiere 

    Al usar let compramos/declaramos, una vez creamos con let una variable, no hace falta volver a poner let. 
    log nombre="Pepe" 
    Si n¡ponemos en console.log(nombre) nos traerá Pepe porque no estan las comillas 

    Cuando vamos a crear un Let los identificadores se escriben como Camel case. Significa que la primera palabra va siempre en minuscula y luego la siguiente palabra junta sin separar y en mayuscula la primera letra ej. pedroEsElProfe

const 
    funciona parecido a let pero con esto ya no se puede cambiar el valor se usa para cosas que no se cambian como DNI o para guardar elementos que no variarán. 

    Cuando escribimos un const se escribe Upper snake case ej. PEDRO_ES_EL_PROFE

var
    La variable más clásica, funciona igual que let. 
    

    DIFERENCIA LET Y CONST 

    - Puedo crear un let sin valor pero no puedo crear un const sin valor. *puedo declarar el valor de let más adelante poniendo = volviendo a crear

*/

/* En la consola siempre aparecera de arriba hacia bajo
*/

/* DATOS PRIMITIVOS 

String Dato de cadena de texto, se representa entre comillas tanto dobles como simples.Uso de acento abierto, `` versatil

Number No usamos comillas, ponemos directamente el numero, nos permitirá hacer matematicas con ello, pero tiene un límite de carácteres que al superarse es un BigInt, un numero muy grande. 

Boolean no usamos comillas y escribimos true o false. Solo puede tener dos estados. 

Undefined lo contrario a definir un valor. Este dato aparecerá cuando hemos creado una variable pero no gemos definido. 

Null Es un dato vacio, se utilica para hacer uso más tarde de la variable. 

NaN hace referencia a que el valor o valores que intentamos, usar, resptar o realizar una operacon matemática no es un numero noy a number. 
*/


let string = `Valencià`
console.log(string)

let number = 6+6
console.log(number)

let boolean = true
console.log(boolean)

string = `1` + 5
console.log(string)

string = `Hola, ` +`clase`
console.log(string)

const NOMBRE= "Juan"
string = `Hola, ` + NOMBRE
console.log(string)

boolean = true + 1
console.log(boolean)

let age = 23 
const NAME = 'Lucas'
console.log('Hola, me llamo ' + NAME + ' y tengo ' + age +' años.')

age = 50 
const APELLIDO = 'Antonia'
console.log(`Hola, me llamo ${APELLIDO}, y tengo ${age} años.`)

/* OPERADORES ARITMÉTICOS
Suma
Resta
Multiplicación *
División /
Módulo %
Incremento ++ le suma uno al valor que sea
Decremento -- resta uno al valor que sea 
Exponente ej 2**5 
*/

age = 40
console.log(age)
age++
console.log(age)
age+=7 /* OPERADORES ASIGNACIÓN/Asig. suma*/
console.log(age)

/* OPERADORES ASIGNACIÓN
Asignación 
Asig. suma 
Asig. resta
Asig. multiplicacion
Asig. division
Asig. módulo
*/

