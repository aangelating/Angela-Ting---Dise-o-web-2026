// JSON Es un formato de intercambio de datos ligero y facil de leer y escribir. Es utilizado para transmitir datos entre un servidor y un cliente web, asi como para almacenar y recuperar datos en bases de datos. 

//Es simplemente una sintaxis, se asemeja a la sintasis de objetos y array en JavaScript, pero con diferencias. Tenermos un array de objetos, donde cada objeto representa a una persona con sus propiedades 'nombre' y 'edad'. Una diferencia clave con respecto a los objetos es que están rodeadas con comillas dobles. ''nombre'': ''Pedro'' 


//Es una manera de transportar la información de una manera legible para cualquier persona. 

//Faciles de leer y de escrinir. Se utiliza de almacenaje. Es compatible con casi todos los lenguajes de programacion. 

/* Fetch es una herramienta al que le pedimos. 

fetch ('./alumons.json') // llamamos 
    .then(response => response.json()) // se prepara 
    .then(data => console.log(dat)); // obtenemos 

    fetch('https://pokeapi.co/api/v2/pokemon/charizard')
    .then(response => response.json())
    .then(data => {
        console.log(data.name)
        console.log(data.weight)
    })

    .catch(error => console.error(error))
    
    */  
   
   /* fetch('https://hp-api.onrender.com/api/characters') //pedimos
    .then(response => response.json()) //prepara
    .then(data => { //obtenemos
        console.log(data[0].name)
        console.log(data[0].alternate_names)
        console.log(data[0].species)
    })

    .catch(error => console.error(error)) */
    
/*  
    fetch('https://hp-api.onrender.com/api/characters') //pedimos
    .then(response => response.json()) //prepara
    .then(data => { //obtenemos
       data.forEach(character => {
        console.log(character.name)
       })
    })

    .catch(error => console.error(error)) */

    let characterContainer = document.getElementById('character-grid')

    fetch('https://hp-api.onrender.com/api/characters') //pedimos
    .then(response => response.json()) //prepara
    .then(data => { //obtenemos
       data.forEach(character => {
        let newCharacter = document.createElement('li')
        newCharacter.classList.add('character-grid__character')
       newCharacter.innerHTML= `
        <img src="${character.image}">
        <h3>${character.name}</h3>
        <span>${character.house}</span>
       `
       characterContainer.appendChild(newCharacter)
      })

    })

    .catch(error => console.error(error))