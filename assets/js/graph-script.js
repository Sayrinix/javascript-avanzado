function getNodes(token) {
  const query = `
    query {
      posts(first: 50, where: { categoryIn: [4, 5, 6, 7, 8] }){
        nodes {
          fecha
          temporada
          episodio
        }
      }
    }`;

  return fetch('https://saluciano.laboratoriodiseno.cl/rick-and-morty/wordpress/graphql', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ query })
  })
  .then(response => response.json());
}


// aquí llamas a la función // puedes ver el token en tu jwt.php
const token = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3NhbHVjaWFuby5sYWJvcmF0b3Jpb2Rpc2Vuby5jbC9yaWNrLWFuZC1tb3J0eS93b3JkcHJlc3MiLCJpYXQiOjE3NjQ1MDE4MDQsIm5iZiI6MTc2NDUwMTgwNCwiZXhwIjoxNzY1MTA2NjA0LCJkYXRhIjp7InVzZXIiOnsiaWQiOiIyIn19fQ.I45MxnbwUdwxupUmRiV6Fxj1K_hlSyJkzU4DKWxPlWw"; 

getNodes(token)

.then(wpJson => {
  console.log(wpJson); // ver en consola
  const contenedor = document.getElementById('containerTable');

  wpJson.data.posts.nodes.forEach(post => {
    let fecha = post.fecha;
    let episodio = post.episodio;
    let temporada = post.temporada;
    const tabla = document.createElement('tr');
    tabla.innerHTML = `
    <th scope="row">#</th>
      <td>${fecha}</td>
      <td>${temporada}</td>
      <td>${episodio}</td> `;
      contenedor.appendChild(tabla);
  });
  
})
.catch(err => console.error("Error:", err));
