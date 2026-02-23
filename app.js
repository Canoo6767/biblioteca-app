const API_URL = "http://localhost:3000/api/libros";

const listaLibros = document.getElementById("lista-libros");
const form = document.getElementById("form-libro");

async function cargarLibros() {
  const res = await fetch(API_URL);
  const libros = await res.json();
  listaLibros.innerHTML = "";
  libros.forEach(libro => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span><strong>${libro.titulo}</strong> - ${libro.autor}</span>
      <span>
        <button onclick="eliminarLibro(${libro.id})">Eliminar</button>
        <button onclick="editarLibro(${libro.id}, '${libro.titulo}', '${libro.autor}')">Editar</button>
      </span>
    `;
    listaLibros.appendChild(li);
  });
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const titulo = document.getElementById("titulo").value;
  const autor = document.getElementById("autor").value;

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ titulo, autor })
  });

  form.reset();
  cargarLibros();
});

async function eliminarLibro(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  cargarLibros();
}

async function editarLibro(id, tituloActual, autorActual) {
  const nuevoTitulo = prompt("Nuevo título:", tituloActual);
  const nuevoAutor = prompt("Nuevo autor:", autorActual);

  if (nuevoTitulo && nuevoAutor) {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ titulo: nuevoTitulo, autor: nuevoAutor })
    });
    cargarLibros();
  }
}

// Inicializar
cargarLibros();
