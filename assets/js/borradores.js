
//PRIMER INTENTO, no funcionaba, ni mostraba cuál era el error, luego lo hice con async await para identificar el error y me salió que era 403. Estaban mal puestas unas líneas de código en wp-config.php 

/* console.log('script funcionando');

//Obtener token

function getToken(){
    return fetch('http://localhost:8888/rick-and-morty/jwt.php')
    .then(response => response.json())
    .then(data => {
        if(data.error){
            throw new Error(data.error);
        }
        console.log('Token recibido:', data.token);
        return data.token;
    })
}

//Obtener posts
function obtenerPost(token){
    return fetch('http://localhost:8888/rick-and-morty/wordpress/wp-json/wp/v2/posts?_embed', {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
        },
    })
    .then(response => response.json());
}

//Mostrar los post
function mostrarPost(){
    getToken()
    .then(token => obtenerPost(token))
    .then(posts => {
        let contenedorPadre = document.getElementById('cajaEntradas');
        contenedorPadre.innerHTML = '';

    posts.forEach(objeto => {

      let dataImagen = objeto._embedded["wp:featuredmedia"]?.[0];
      console.log(dataImagen);
      let imagenUrl = dataImagen ? dataImagen.source_url : "../img/img-respaldo.webp"; 
      let dataCategory = objeto._embedded["wp:term"][0][0];
      let categoria = dataCategory ? dataCategory.name : "Sin categoría";
      let titulo = objeto.title.rendered;
      let descripcion = objeto.excerpt.rendered;

      let caja = document.createElement('div');
      caja.classList.add('col-md-4', 'mb-4',);

      caja.innerHTML += `<div class="contenedor-ent pb-3 d-flex flex-column"><div class="cont-img"><img src="${imagenUrl}" alt="" class="mb-3"></div><h4 class="fw-bold text-primary">${titulo}</h4><p class="mb-3">${descripcion}</p><a href="#" class="btn btn-primary mb-3">Ver más</a><span class="border border-info text-primary p-2 text-center">${categoria}</span></div>`;

      contenedorPadre.appendChild(caja);
    })
    })
    .catch(error => console.error('Error', error));    
  } */


/* //Modal

document.addEventListener("DOMContentLoaded", () => {
  const modalEl = document.getElementById("miModal");
  const modal = new bootstrap.Modal(modalEl);
  const audio = document.getElementById("miAudio");

  modal.show();

  modalEl.addEventListener("hidden.bs.modal", () => {
    audio.play().catch(err => {
      console.log("No se pudo reproducir el audio automáticamente:", err);
    });
  });
});
 */
//Obtener API REST de Wordpress

/* const apiURL = 'http://localhost:8888/rick-and-morty/wordpress/index.php/wp-json/wp/v2/posts?_embed';

let dataEntradas = [];

async function obtenerData(){
  try{
    const respuesta = await fetch(apiURL);

    if(!respuesta.ok){
      throw new Error("Error en la solicitud");
    }

    const parsear = await respuesta.json();
    dataEntradas = parsear;

    let contenedorPadre = document.getElementById('cajaEntradas');
    contenedorPadre.innerHTML = '';

    dataEntradas.forEach(objeto => {

      let dataImagen = objeto._embedded["wp:featuredmedia"]?.[0];
      console.log(dataImagen);
      let imagenUrl = dataImagen ? dataImagen.source_url : "./img/img-respaldo.webp"; 
      let dataCategory = objeto._embedded["wp:term"][0][0];
      let categoria = dataCategory ? dataCategory.name : "Sin categoría";
      let titulo = objeto.title.rendered;
      let descripcion = objeto.excerpt.rendered;

      let caja = document.createElement('div');
      caja.classList.add('col-md-4', 'mb-4',);

      caja.innerHTML += `<div class="contenedor-ent pb-3 d-flex flex-column"><div class="cont-img"><img src="${imagenUrl}" alt="" class="mb-3"></div><h4 class="fw-bold text-primary">${titulo}</h4><p class="mb-3">${descripcion}</p><a href="#" class="btn btn-primary mb-3">Ver más</a><span class="border border-info text-primary p-2 text-center">${categoria}</span></div>`;

      contenedorPadre.appendChild(caja);
    })
  }
  catch(error){
        console.error('Hubo un problema:', error); 
    }
} */

/* obtenerData();
 */
