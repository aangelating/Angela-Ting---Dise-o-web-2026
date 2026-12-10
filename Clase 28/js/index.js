/* OPERADORES COMPARACIÓN 
igual ==
Estrict. Igual === siempre da un resultado true o false en este caso 5=="5"//true se compara si un numero es igual a otro numero aunque los tipos de datos sean distintos. 
No igual != siempre da un resultado true o false. Se compara si un numero es igual al otro caso: 5!="5"// false
Estrict. no igual !== se compara si es estrictamente distinto a otro. 
Mayor que >
Menor que <
Mayor o igual que >=
Menor o igual que <=
*/

let age = 18
console.log(age > 18)
console.log(age == 18)

if (age == 18)  {
    console.log('Es mayor de edad.')
} /* lo de dentro de paréntesis es un argumento, aqui comparamos si es mayor que 18. IF estructura de control, nos permite ejecutar codigo. Se pueden hacer varias comparaciones en cadena antes de llegar al else*/ else {
    console.error('Es menor.')
} /* ELSE ( si no) tiene que ir justo en el cierre, si al age le ponemos un numero distinto al 18 pondrá en console un error y Es menor. */ 

/* MANERA EN LA QUE SE ESCRIBE
if (age == 18)  {
    console.log('Es mayor de edad.')
} else {
    console.error('Es menor.')
}*/

let note = 5
if (note >= 5 ) {
    console.log('Aprobado')
} else{
    console.log('Suspendido')
}


let niñoBueno = true
if (niñoBueno)/* No es necesario poner en el if() lo de == true porque es un booleano
}*/{
    console.log( 'Papa Noel viene')
} else {
    console.log('Carbón')
}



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


const MAYORIA_EDAD = 18

let edad = 31
let carnet = false 

if (edad <= 18 && carnet) {
    console.log('Puede conducir.')
} else {
    console.log ('Cárcel.')
}



if (edad < 18 ) {
    console.log('No puedes beber')
} else if (edad >= 18  && edad <=30) {
    console.log('Estas en la flor de la vida')
} else {
    console.log('Necesitas andador')
}

