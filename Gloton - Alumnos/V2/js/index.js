const GLOTON = document.getElementById('gloton')
const POINTS = document.getElementById('points')
const SUBIR_NIVEL = document.getElementById('btn-subir-nivel')

SUBIR_NIVEL.style.display = 'none'

let conteo = 0
let nivel = 1

function alimentar() {
    if (conteo < 10){
        conteo++
        POINTS.innerText = conteo
        SUBIR_NIVEL.style.display = 'none'
    } else{
        GLOTON.classList.remove('ri-emotion-unhappy-fill')
        GLOTON.classList.add('ri-emotion-happy-fill')
        SUBIR_NIVEL.style.display = 'inline'
    }
    
}

function subirNivel() {
    nivel++
    POINTS.innerText = conteo
    GLOTON.style.fontSize = `calc(3rem + ${conteo}rem)`
    SUBIR_NIVEL.style.display = 'none'
   
}
      

  
      
