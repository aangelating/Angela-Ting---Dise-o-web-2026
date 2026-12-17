/*
push 

splice. podemos eliminar uno o mas elementos de una array y opcionalmente agregar nuevos elementos en su lugar. Requiere de tres parámetros: El índice,desde el cual comienza a elimintar. numero, numero de elemento a eliminar y elemento. 

IndexOf

Reverse, invertir el orden del elemento de un array 

Join, unir elementos de un array en una cadena de texto. 

ForEach

Map devuelve una nueva array con los resultados de la funcion ejecutada en cada elemento. 

Find encontrar un elemento en el arroy y devolverlo. Si no se encuentra devuelve undefined. 

ESTO SIRVE PARA FILTRAR

        El html
<body>
    <button id="filter"> Menos de 3 faltas</button>
    <ul id="students-list"></ul>
</body>

        El JavaScript

const alumnos = [
    {nombre: 'Pepe', falta: 2},
    {nombre: 'Juan', falta: 4},
    {nombre: 'Maria', falta: 1},
    {nombre: 'Pedro', falta: 0},
    {nombre: 'Elena', falta: 32},
]

let alumnosFilter = alumnos.filter((alumno) => {return alumno.falta < 3})
let studentList = document.getElementById('students-list')
let filterButton = document.getElementById('filter')

window.addEventListener('load', () => {
    alumnos.forEach((alumno) => {
        let alumnoLi = document.createElement('li')
        alumnoLi.innerHTML = `
            <h3>${alumno.nombre}</h3>
            <span>Faltas: ${alumno.falta}</span>
    `
    studentList.appendChild(alumnoLi)
    })
})

console.log(alumnosFilter)

filterButton.addEventListener('click', () =>{
    studentList.innerHTML = ''

    alumnosFilter.forEach((alumno) => {
        let alumnoLi = document.createElement('li')
        alumnoLi.innerHTML = `
            <h3>${alumno.nombre}</h3>
            <span>Faltas: ${alumno.falta}</span>
    `
    studentList.appendChild(alumnoLi)
    })
})

*/


/*
image-url"
upload
gallery-grid
 */

 let imageInput = document.getElementById('image-url')
 let uploadButton = document.getElementById('upload')
 let galleryGrid  = document.getElementById('gallery-grid')

 let gallery = JSON.parse(localStorage.getItem('saved-gallery')) ? JSON.parse(localStorage.getItem('saved-gallery')) : []
 createGallery() 


 //? pregunta si es true 
 uploadButton.addEventListener('click', (e) => {
    e.preventDefault()

    if (imageInput.value != '') {
        gallery.push(imageInput.value) //aqui guardar porque el array cambia
        localStorage.setItem('saved-gallery', JSON.stringify(gallery))
        createGallery()
    } else { 
        alert('Pon una imagen')
    }

 })

 function createGallery() {
    galleryGrid.innerHTML = ''
    gallery.forEach((image) => {
        let newImage = document.createElement('li')
        newImage.classList.add('gallery-grid__image')
        newImage.innerHTML = `
            <img src="${image}">
            `
            galleryGrid.appendChild(newImage)
        
    })
 }