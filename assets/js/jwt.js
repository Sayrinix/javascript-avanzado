
//Función hecha con async await para ver los errores.
async function mostrarPost() {
    try {
        // Obtener token
        const tokenResp = await fetch('https://saluciano.laboratoriodiseno.cl/rick-and-morty/jwt.php');
        const tokenData = await tokenResp.json();
        const clave = tokenData.token;

        console.log('Token recibido:', clave);

        // Obtener posts
        const postsResp = await fetch('https://saluciano.laboratoriodiseno.cl/rick-and-morty/wordpress/wp-json/wp/v2/posts?_embed&per_page=20&categories_exclude=9', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${clave}`,
                'Content-Type': 'application/json'
            },
        });

        console.log('Status respuesta posts:', postsResp.status);

        const postsText = await postsResp.text();
        console.log('Respuesta posts:', postsText);

        if (!postsResp.ok) throw new Error(`HTTP ${postsResp.status}`);

        const posts = JSON.parse(postsText);

        // Mostrar posts
        const contenedorPadre = document.getElementById('caja_entradas');
        contenedorPadre.innerHTML = '';

        posts.forEach(objeto => {
            const dataImagen = objeto._embedded["wp:featuredmedia"]?.[0];
            const imagenUrl = dataImagen ? dataImagen.source_url : "../img/img-respaldo.webp"; 
            const dataCategory = objeto._embedded["wp:term"][0][0];
            const categoria = dataCategory ? dataCategory.name : "Sin categoría";
            const titulo = objeto.title.rendered;
            const descripcion = objeto.excerpt.rendered;
            let personajesAcf = objeto.acf.personajes_principales;
            let fechaAcf = objeto.acf.fecha_source.formatted_value;
            let tempAcf = objeto.acf.temporada;
            let episodioAcf = objeto.acf.episodio;

            const caja = document.createElement('div');
            caja.classList.add('col-md-4', 'mb-4');

            caja.innerHTML = `
                <div class="contenedor-ent pb-3 d-flex flex-column">
                    <div class="cont-img"><img src="${imagenUrl}" alt="" class="mb-3"></div>
                    <h4 class="fw-bold text-primary">${titulo}</h4>
                    <p class="mb-3">${descripcion}</p>
                    <span>
                    <ul>
                    <li>Personajes principales del episodio:<strong> ${personajesAcf}</strong></li>
                    <li>Fecha de estreno:<strong> ${fechaAcf}</strong></li>
                    <li>Temporada:<strong> ${tempAcf}</strong></li>
                    <li>Episodio N°:<strong> ${episodioAcf}</strong></li>
                    </ul>
                    </span>
                    <a href="#" class="btn btn-primary mb-3">Ver más</a>
                    <span class="border border-info text-primary p-2 text-center">${categoria}</span>
                </div>
            `;

            contenedorPadre.appendChild(caja);
        });

    } catch (error) {
        console.error('Error al obtener posts:', error);
    }
}

mostrarPost();


