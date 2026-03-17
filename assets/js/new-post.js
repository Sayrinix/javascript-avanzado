console.log("el script new-post.js se está ejecutando")

// ==== TOKEN JWT ====
const TOKEN = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3NhbHVjaWFuby5sYWJvcmF0b3Jpb2Rpc2Vuby5jbC9yaWNrLWFuZC1tb3J0eS93b3JkcHJlc3MiLCJpYXQiOjE3NjQ1MzMxODMsIm5iZiI6MTc2NDUzMzE4MywiZXhwIjoxNzY1MTM3OTgzLCJkYXRhIjp7InVzZXIiOnsiaWQiOiIyIn19fQ.czZmrNyH2NwVFsjU-bm8DUI0pYWg2yrwqgu7zMF1ho4";

// COMO OBTENER EL TOKEN REAL EN LA CONSOLA EN WINDOWS POWERSHELL
/*
curl.exe -X POST "https://saluciano.laboratoriodiseno.cl/rick-and-morty/wordpress/wp-json/jwt-auth/v1/token" `
  -H "Content-Type: application/x-www-form-urlencoded" `
  -d "username=sayrinix" `
  -d "password=tm^C!sGc8k*B#Q4svPNmOgo^"

*/

//CONFIGURACIONES PLUGIN TOASTR

toastr.options = {
    "closeButton": true,
    "progressBar": true,
    "positionClass": "toast-bottom-right",
    "timeOut": "2000"
};
// ==== FUNCIÓN PARA CREAR UN POST ====
function crearPost(titulo, nombreUsuario, imagenPost, comentarioUsuario) {

  const data = {
    status: "publish",
    title: titulo,
    categories: [9],
    meta: {
      nombre: nombreUsuario,
      imagen: imagenPost,
      comentario: comentarioUsuario
    }
  };

  return fetch("https://saluciano.laboratoriodiseno.cl/rick-and-morty/wordpress/wp-json/wp/v2/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + TOKEN
    },
    body: JSON.stringify(data)
  })
  .then(res => res.json())
  .then(data => {
    console.log("POST CREADO:", data);
    return data;
  })
  .catch(err => console.error("Error creando post:", err));
}


// ==== OBTENER IMAGEN DESDE MEDIA ====
async function subirImagen(archivo) {
  const formData = new FormData();
  formData.append("file", archivo);

  const res = await fetch("https://saluciano.laboratoriodiseno.cl/rick-and-morty/wordpress/wp-json/wp/v2/media", {
    method: "POST",
    headers: {
      "Authorization": "Bearer " + TOKEN
      // NO pongas Content-Type aquí, fetch lo agrega solo
    },
    body: formData
  });

  const data = await res.json();
  console.log("Respuesta subida imagen:", data);
  return data.id; // ← ESTE es el ID correcto
}



// ==== EVENTO DEL BOTÓN ====
document.addEventListener("DOMContentLoaded", () => {

  const btn = document.getElementById("btnCrear");
  if (!btn) return;

  btn.addEventListener("click", async (e) => {
    e.preventDefault();

    const nombreUsuario = document.getElementById("nombreUsuario").value;
    const comentarioUsuario = document.getElementById("comentario").value;
    const titulo = document.getElementById("tituloEntrada").value;
    const archivoImagen = document.getElementById("imagenDestacada").files[0];
    console.log("archivoImagen:", archivoImagen);
    let imagenPost = null;

    if (archivoImagen) {
  console.log("Subiendo imagen...");
  imagenPost = await subirImagen(archivoImagen);
  console.log("ID imagen subida:", imagenPost);
}

   let resultado = await crearPost(titulo, nombreUsuario, imagenPost, comentarioUsuario);

     // MENSAJE DE TOASTR
      if (resultado && !resultado.code) {
        toastr.success("Post creado con éxito");
      } else {
        toastr.error("Hubo un error al crear el post");
      }

    setTimeout(() => {
      mostrarPostSCF();
    }, 300);

    document.querySelector("form.mb-4").reset();
  });

});

async function obtenerImagenDesdeMedia(imagenPost) {
  try {
    const res = await fetch(`https://saluciano.laboratoriodiseno.cl/rick-and-morty/wordpress/wp-json/wp/v2/media/${imagenPost}`);
    const data = await res.json();

    return data.source_url || "";
  } catch (error) {
    console.error("Error obteniendo imagen desde media:", error);
    return "";
  }
}


// ==== TOKEN ====
function obtenerToken() {
  return fetch('https://saluciano.laboratoriodiseno.cl/rick-and-morty/jwt.php')
    .then(res => res.json())
    .then(data => {
      if (!data.token) throw new Error("No se recibió un token válido.");
      return data.token;
    });
}


// ==== OBTENER POSTS ====
function obtenerPost(token) {
  return fetch('https://saluciano.laboratoriodiseno.cl/rick-and-morty/wordpress/wp-json/wp/v2/posts?categories=9&per_page=100', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  }).then(res => res.json());
}


// ==== MOSTRAR POSTS ====
async function mostrarPostSCF() {

  const token = await obtenerToken();
  const posts = await obtenerPost(token);

  const postLista = document.getElementById('container-entradas');
  postLista.innerHTML = "";

  for (const post of posts) {

    const columna = document.createElement('div');
    columna.classList.add('col-md-4');

    const scfNombre = post.meta.nombre || "";
    const scfComentario = post.meta.comentario || "";
    const imagenID = post.meta.imagen;

    let imagenURL = "";
    if (imagenID) {
      imagenURL = await obtenerImagenDesdeMedia(imagenID);
    }
    
    const nombreEntrada = scfNombre
      ? `Hola! Mi nombre es ${scfNombre}`
      : "Ups! No tengo nombre!";

    const comentario = scfComentario
      ? `Mi comentario es: ${scfComentario}`
      : "El autor del post no ha declarado su comentario";

    columna.innerHTML = `
      <div class="p-4 border mb-4">
        <div class="d-flex my-3">
        <button class="btn btn-sm btn-warning btn-editar me-3" data-bs-toggle="modal" data-bs-target="#modalEdicion" data-id="${post.id}">Editar</button>
        <button class="btn btn-sm btn-danger btn-eliminar" data-id="${post.id}">Eliminar</button>
        </div>
        ${imagenURL ? `<img src="${imagenURL}" class="w-100 mb-3">` : ""}
        <h2>${post.title.rendered}</h2>
        <h4>${nombreEntrada}</h4>
        <p>${comentario}</p>
      </div>
    `;
    postLista.appendChild(columna);
    
 //Guardar el ID del Post 
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("btn-editar")) {
    const id = e.target.getAttribute("data-id");

    // Guardar ID en input del modal
    document.getElementById("postIdHidden").value = id;

    console.log("ID cargado en modal:", id);
  }
});

  }
}

mostrarPostSCF();


// MODAL DE EDICIÓN 
const miModal = document.getElementById('modalEdicion');
const nuevoModal = new bootstrap.Modal(miModal);

// BOTÓN GUARDAR CAMBIOS
document.getElementById("btnGuardar").addEventListener("click", async () => {

  const idPost = document.getElementById("postIdHidden").value;

  console.log("ID A EDITAR:", idPost);

  const titulo = document.getElementById("tituloEntradaInp").value;
  const nombreUsuario = document.getElementById("nombreUsuarioInp").value;
  const comentarioUsuario = document.getElementById("comentarioInp").value;
  const archivoImagen = document.getElementById("imagenDestacadaInp").files[0];

  let imagenPost = null;
  if (archivoImagen) {
      imagenPost = await subirImagen(archivoImagen);
  }

  const resultado = await editarPost(idPost, titulo, nombreUsuario, imagenPost, comentarioUsuario);

  // MENSAJE DE TOASTR
  if (resultado && !resultado.code) {
    toastr.success("Post editado con éxito");
  } else {
    toastr.error("Hubo un error al editar el post");
  }

  mostrarPostSCF();

  bootstrap.Modal.getInstance(miModal).hide();
});


// FUNCIÓN EDITAR POST
async function editarPost(idPost, titulo, nombreUsuario, imagenPost, comentarioUsuario) {
  const resGet = await fetch(
    `https://saluciano.laboratoriodiseno.cl/rick-and-morty/wordpress/wp-json/wp/v2/posts/${idPost}`,
    {
      headers: {
        "Authorization": "Bearer " + TOKEN
      }
    }
  );

  const postActual = await resGet.json();

  // Condiciones para mantener o reemplazar imagen en el modal
  const imagenAnterior = postActual.meta?.imagen || null;
  const imagenFinal = imagenPost ? imagenPost : imagenAnterior;

  const data = {
    title: titulo,
    meta: {
      nombre: nombreUsuario,
      imagen: imagenFinal,
      comentario: comentarioUsuario
    }
  };
  const res = await fetch(
    `https://saluciano.laboratoriodiseno.cl/rick-and-morty/wordpress/wp-json/wp/v2/posts/${idPost}`, 
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + TOKEN
      },
      body: JSON.stringify(data)
    }
  );

  const result = await res.json();
  console.log("POST EDITADO:", result);

  return result;
}



//PRELLENADO PARA LOS INPUTS
document.addEventListener("click", async (e) => {
  if (e.target.classList.contains("btn-editar")) {
    
    const id = e.target.getAttribute("data-id");
    document.getElementById("postIdHidden").value = id;

    console.log("Abriendo modal para ID:", id);

    const token = await obtenerToken();
    const post = await fetch(
      `https://saluciano.laboratoriodiseno.cl/rick-and-morty/wordpress/wp-json/wp/v2/posts/${id}`,
      { headers: { "Authorization": "Bearer " + token } }
    ).then(res => res.json());

    // PRELLENAR CAMPOS
    document.getElementById("tituloEntradaInp").value = post.title.rendered || "";
    document.getElementById("nombreUsuarioInp").value = post.meta.nombre || "";
    document.getElementById("comentarioInp").value = post.meta.comentario || "";

    if (post.meta.imagen) {
      const imgURL = await obtenerImagenDesdeMedia(post.meta.imagen);
      
      document.getElementById("imagenDestacadaInp").dataset.currentImg = imgURL;
    }
  }
});

// ELIMINAR POST
async function eliminarPost(idPost) {
  if (!idPost) {
    console.error("No se recibió un ID válido para eliminar.");
    toastr.error("ID de post no válido.");
    return;
  }

  const confirmDelete = confirm("¿Seguro que deseas eliminar este post?");
  if (!confirmDelete) return;

  toastr.info("Eliminando post...");

  const res = await fetch(
    `https://saluciano.laboratoriodiseno.cl/rick-and-morty/wordpress/wp-json/wp/v2/posts/${idPost}?force=true`,
    {
      method: "DELETE",
      headers: {
        "Authorization": "Bearer " + TOKEN
      }
    }
  );

  const result = await res.json();
  console.log("POST ELIMINADO:", result);

  if (result.deleted || result.id) {
    toastr.success("Post eliminado con éxito");
  } else {
    toastr.error("Hubo un error al eliminar el post");
  }

  mostrarPostSCF();
}

// BOTÓN DE ELIMINAR
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("btn-eliminar")) {
    const idPost = e.target.getAttribute("data-id");
    eliminarPost(idPost);
  }
});




