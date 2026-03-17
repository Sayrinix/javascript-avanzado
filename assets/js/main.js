

//Obtener información de la API de rick and morty

let char = [];

let filtros = {
    especies: "all",
    estado: "all",
    genero: "all"
}
async function personajes(){
    //URL
    const urlApi = 'https://rickandmortyapi.com/api/character';

    try{
        const respuesta = await fetch(urlApi);

        //verificar

        if(!respuesta.ok){
            throw new Error('Error al obtener los personajes'); 
        }

        //Traer JSON
        const data = await respuesta.json();
        console.log(data);
        char = data.results

        mostrarPersonajes();

        /* char.forEach(function(personaje) {
            console.log(personaje.name);

            let nombre = personaje.name;
            let estado = personaje.status;
            let especie = personaje.species;
            let genero = personaje.gender;
            let imagen = personaje.image;
            let origen1 = personaje.origin;
            let origen = origen1.name;
            
            let contenedor = document.createElement('div');
            contenedor.classList.add('col-md-3', 'mb-4');
            contenedor.innerHTML += '<div class="card"><img src="' + imagen + '" class="card-img-top" alt="' + nombre + '"><div class="card-body"><h2 class="card-title">' + nombre + '</h2><p class="card-text"> <strong> Status: </strong>' + estado +'</p><p class="card-text"> <strong> Species: </strong>' + especie +'</p><p class="card-text"><strong> Gender: </strong>' + genero + '</p><p class="card-text"><strong>Origin: </strong>' + origen + '</p></div></div>';
            
            document.getElementById('contenedorChar').appendChild(contenedor);
        }); */


    }
    catch(error){
        console.error('Hubo un problema:', error); 
    }
}

function mostrarPersonajes(){
    const contenedorPadre = document.getElementById('contenedorChar');
    contenedorPadre.innerHTML = ''

    char.forEach(personaje => {

            console.log(personaje.name);

            let nombre = personaje.name;
            let estado = personaje.status;
            let especie = personaje.species;
            let genero = personaje.gender;
            let imagen = personaje.image;
            let origen1 = personaje.origin;
            let origen = origen1.name;

            if  ((filtros.especies === "all" || especie === filtros.especies) && 
                (filtros.estado === "all" || estado === filtros.estado) &&
                (filtros.genero === "all" || genero === filtros.genero)){

                 let contenedor = document.createElement('div');
            contenedor.classList.add('col-md-3', 'mb-4');

            contenedor.innerHTML += `<div class="card"><img src="${imagen}" class="card-img-top" alt="${nombre}"><div class="card-body"><h3 class="card-title">${nombre}</h3><h6 class="card-text"> <strong> Status: </strong>${estado}</h6><h6 class="card-text"> <strong> Species: </strong>${especie}</h6><h6 class="card-text"><strong> Gender: </strong>${genero}</h6><h6 class="card-text"><strong>Origin: </strong>${origen}</h6></div></div>`;
            
            contenedorPadre.appendChild(contenedor);
            }
        });


}

    document.getElementById('filtro_especie').addEventListener('change', (e) => {
  filtros.especies = e.target.value;
  mostrarPersonajes();
});

document.getElementById('filtro_estado').addEventListener('change', (e) => {
  filtros.estado = e.target.value;
  mostrarPersonajes();
});

document.getElementById('filtro_genero').addEventListener('change', (e) => {
  filtros.genero = e.target.value;
  mostrarPersonajes();
});


personajes();