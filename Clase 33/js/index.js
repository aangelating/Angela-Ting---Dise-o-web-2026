/* Tipos de datos Object

    OBJETO 
        Los datos de tipo objeto son contenedores inteligentes que almacenan no solo valores, sino también compotamientos organizados bajo un msmo techo conceptual. Tienen propiedades y métodos. Creamos un objeto usando llaves {} y asignamos propiedades y métodos a través de pares clave-valor 
        
                const miObjeto = {
                    clave: valor;
                };
                
                const alumno = {
                    nombre: 'Juan',
                    edad: 30, 
                    saludar: function() {
                        console.log('!Hola!):
                    }
                };
        Nos serviria para un producto, propiedad (nombre, precio, cantidad..) metodo (añadir carrito) se puede cambiar el valor de una propiedad de un objeto mediante la anotación de puntos y asignando su nuevo valor.      
                */

let alumno = {
    nombre: 'Juanito',
    edad: 30, 
    saludar: (persona) => {
        console.log(`Hola, ${persona} me llamo ${alumno.nombre} y tengo ${alumno.edad} años.`)
    }
}

alumno.saludar('Pedro')

/* funcion arrow puedo quitar paréntesis y las llaves para dejar en una línea.

let alumno = {
    nombre: 'Juanito',
    edad: 30, 
    saludar: persona => console.log(`Hola, ${persona} me llamo ${alumno.nombre} y tengo ${alumno.edad} años.`)
    
}*/


/* 
ARRAY 
Los datos de tipo array son contenedores inteligentes que almacenan no solo valores, sino también comportamientos. Es una entidad que contiene propiedades y métodos. Se genera dentro de una variable y se accede a sus propiedades y metodos mediante la notacion de corchetes [] es como una lista. Para acceder a estos valores se hace por la notación de corchetes, ya que utiliza índices numéricos para acceder a sus elementos. 

Un array podría ser el carrito de la compra, es una lista de productos. 

se empieza la enumeracion en 0
*/

let carrito = [ 
/*0*/  {nombre: 'Zapatillas', precio: 100, cantidad: 1},
/*1*/  {nombre: 'Calcetines', precio: 50, cantidad: 3},
/*2*/  {nombre: 'Cordones', precio: 60, cantidad: 4},
]

console.log(carrito[0].nombre)


let count = 0
console.log(carrito[count].nombre)

document.getElementById('siguiente-producto').addEventListener('click', () => {
    count++
    console.log(carrito[count].nombre)
})

/* 
DATE 
Nos permite coger la fecha y la hora actual. Se crea con la palabra "new" y "Date"
*/

let fecha = new Date()

console.log(`${fecha.getHours()}:${fecha.getMinutes()}`)


/*
RegExp
Se usa para buscar patrónes de texto.

Es un dato que guardas en una variable y escribes el patrón que quieres buscar. 

    let patron = /@/
    console.log(patron.test('angelatingsintor@alumnos.cei.es')) 
    en consola me devuelve true porque esta el @ 

Ejemplo de donde encontrarlo, cuando tienes que crear una contraseña y te piden x requisito. 
*/

let patron = /@/
console.log(patron.test('angelatingsintor@alumnos.cei.es'))

/*
Map
Se genera con new y se añade claves y valores con set()
Podemos poner como calve cualquier cosa.
*/

/*
SET
Se genera con new y se añade claves y valores con add()
No podemos agregar valores duplicados. Se usa para situaciones de seguridad. 
*/

/***********************/

/*

ForEach

    Es uno de los metodos mas importantes de array y ejecuta una funcion en cada elemento. 

    iterar 

*/
