/* DOM es el Document 

 Tenemos constantes... 
 Todo document tiene su argumento

let miObjeto = document.getElementById('')
document.querySelector('')
miObjeto = ''
miObjeto.classList.add('')

Window es el BOM

*/


/*
EVENTO

Es la interacción que tendrá el usuario en la web. 
    Necesitamos un elemento HTML 
    addEventListener debemos indicar dos cosas, el tipo de evento y la funcion que se ejecutarña cuando el evento ocurra. 
        Para hacer más simple la sintaxis podemo susar la funcion arrow, lo hace más compacta. 

    Tipos de eventos
        Click
        Change
        Input
        Kedown
        Keyup
        Mouseenter
        Mouseeleave
        Submit
        Load
        Scroll

    Cuando un evento es activado, el navegador crea un objeto evento que contiene informacion sobre el evento. Para cargar ese objeto debemos pasar como argumento la funcion 'e' que es el objeto evento. Al recibirlo podemos acceder a sus propiedades y métodos. 

    tengo que darle un almacenaje, es e


*/

let miBoton = document.getElementById('mi-boton')

miBoton.addEventListener('click', (e) => {
    miBoton.style.backgroundColor = 'pink'
    console.log(e)
})

/*****/

let chooseColor = document.getElementById ('choose-color')
let applyButton = document.getElementById('apply')
let title = document.getElementById('title')

applyButton.addEventListener('click', () =>{
    e.preventDefault()
    title.style.color = chooseColor.value
})