const GLOTON = document.getElementById('gloton')
const POINTS = document.getElementById('points')

let conteo = 0 

function alimentar() {
    if (conteo < 10){
        conteo++
        POINTS.innerText = conteo
        GLOTON.style.fontSize = `calc(3rem + ${conteo}rem)`
    } else{
        GLOTON.classList.remove('ri-emotion-unhappy-fill')
        GLOTON.classList.add('ri-emotion-happy-fill')
    }
    
}

