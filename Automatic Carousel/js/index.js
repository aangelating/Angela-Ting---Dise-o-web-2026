let images = [
    'media/img1.png',
    'media/img2.png',
    'media/img3.png',
]

let indiceActual = 0
let almacenajeInterval 

const TIMER = 2000
const IMAGEN_ROTATIVA = document.getElementById('imagen-rotativa')

function cambioImagen() {
    IMAGEN_ROTATIVA.style.opacity = '0'
    setTimeout(() => { 
        indiceActual++
        if (indiceActual >= images.length) {
            indiceActual = 0
        }
        IMAGEN_ROTATIVA.src = images[indiceActual]
        IMAGEN_ROTATIVA.style.opacity = '100%'
    }, 300)
}

 function inicioIntervalo() {
        almacenajeInterval = setInterval(cambioImagen, TIMER) 
}  

function stopIntervalo (){
    clearInterval(almacenajeInterval)
}

IMAGEN_ROTATIVA.addEventListener('mouseenter', stopIntervalo)
IMAGEN_ROTATIVA.addEventListener('mouseleave', inicioIntervalo)

inicioIntervalo()