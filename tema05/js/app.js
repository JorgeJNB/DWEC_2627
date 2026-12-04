console.log("app.js cargado");

function aplicarCambios() {
  const primero = document.getElementById("primero");
  const segundo = document.querySelector(".segundo");
  const parrafos = document.querySelectorAll("#contenido p");

  if (primero) {
    primero.textContent = "Texto modificado por JavaScript";
  }
  if (segundo) {
    segundo.classList.add("bg-warning-subtle");
  }
  if (parrafos[2]) {
    parrafos[2].classList.add("text-danger");
  }

  console.log("Cambios aplicados a los párrafos disponibles");
}

function anadirParrafo() {
  const contenido = document.querySelector("#contenido");
  const parrafo = document.createElement("p");
  const numero = contenido.children.length + 1;

  parrafo.textContent = "Párrafo nuevo " + numero;
  contenido.append(parrafo);
  document.querySelector("#aviso2").classList.add("d-none");
  console.log("Párrafo añadido:", numero);
}

function eliminarUltimo() {
  const ultimo = document.querySelector("#contenido").lastElementChild;

  if (ultimo === null) {
    document.querySelector("#aviso2").classList.remove("d-none");
    console.log("No quedan párrafos");
    return;
  }

  ultimo.remove();
  console.log("Último párrafo eliminado");
}
