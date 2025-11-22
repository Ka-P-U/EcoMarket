const inputBuscador = document.getElementById("buscador");

const todosLosProductos = document.querySelectorAll(
  ".frutas, .nueces, .semillas, .cereales, .pseudocereales, .legumbres, .verduras, .naturales"
);

inputBuscador.addEventListener("input", (e) => {
  const textoBusqueda = e.target.value.toLowerCase();

  todosLosProductos.forEach((producto) => {
    const titulo = producto.querySelector("h4, h5").textContent.toLowerCase();

    if (titulo.includes(textoBusqueda)) {
      producto.style.display = "";
    } else {
      producto.style.display = "none";
    }
  });
});
