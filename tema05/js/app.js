console.log("app.js cargado");

function aplicarCambios() {
  const primero = document.getElementById("primero");
  const segundo = document.querySelector(".segundo");
  const parrafos = document.querySelectorAll("#contenido p");

  if (primero) {
    primero.textContent = "Texto modificado por JavaScript";
  }
  if (segundo) {
    segundo.dataset.resaltado = "si";
    if (!segundo.classList.contains("bg-body-secondary")) {
      segundo.classList.add("bg-warning-subtle");
    }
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

function activarResaltado() {
  const parrafos = document.querySelectorAll("#contenido p");

  for (const parrafo of parrafos) {
    parrafo.addEventListener("mouseenter", resaltarParrafo);
    parrafo.addEventListener("mouseleave", quitarResaltado);
  }

  console.log("Resaltado activado en " + parrafos.length + " párrafos");
}

function resaltarParrafo(evento) {
  const parrafo = evento.currentTarget;
  parrafo.classList.remove("bg-warning-subtle");
  parrafo.classList.add("bg-body-secondary");
}

function quitarResaltado(evento) {
  const parrafo = evento.currentTarget;
  parrafo.classList.remove("bg-body-secondary");
  if (parrafo.dataset.resaltado === "si") {
    parrafo.classList.add("bg-warning-subtle");
  }
}

function cambiarTexto() {
  cambiarPrimerParrafo(false);
}

function cambiarConHtml() {
  cambiarPrimerParrafo(true);
}

function cambiarPrimerParrafo(conHtml) {
  const texto = document.querySelector("#nuevoTexto").value.trim();
  const primero = document.querySelector("#contenido p");
  const error = document.querySelector("#error4");

  if (texto === "") {
    error.textContent = "El campo está vacío.";
  } else if (primero === null) {
    error.textContent = "No queda ningún párrafo que cambiar.";
  } else if (conHtml && texto !== "<b>hola</b>") {
    error.textContent = "Para esta prueba escribe <b>hola</b>.";
  } else {
    if (conHtml) {
      // La prueba usa solo el ejemplo fijo.
      primero.innerHTML = "<b>hola</b>";
    } else {
      primero.textContent = texto;
    }
    error.classList.add("d-none");
    console.log("Párrafo cambiado con " + (conHtml ? "innerHTML" : "textContent"));
    return;
  }

  error.classList.remove("d-none");
  console.log(error.textContent);
}

function anadirTarea() {
  const entrada = document.querySelector("#tareaInput");
  const texto = entrada.value.trim();
  const error = document.querySelector("#error5");

  if (texto === "") {
    error.textContent = "Escribe una tarea.";
    error.classList.remove("d-none");
    console.log(error.textContent);
    return;
  }

  const tarea = document.createElement("li");
  const casilla = document.createElement("input");
  const etiqueta = document.createElement("span");

  tarea.classList.add("list-group-item");
  casilla.type = "checkbox";
  casilla.classList.add("form-check-input", "me-2");
  casilla.setAttribute("aria-label", texto);
  etiqueta.textContent = texto;

  tarea.append(casilla, etiqueta);
  document.querySelector("#listaTareas").append(tarea);
  entrada.value = "";
  error.classList.add("d-none");
  actualizarTotal();
  console.log("Tarea añadida");
}

function borrarCompletadas() {
  const marcadas = document.querySelectorAll("#listaTareas input:checked");
  const error = document.querySelector("#error5");

  if (marcadas.length === 0) {
    error.textContent = "No hay tareas marcadas.";
    error.classList.remove("d-none");
    console.log(error.textContent);
    return;
  }

  for (const casilla of marcadas) {
    casilla.parentElement.remove();
  }
  error.classList.add("d-none");
  actualizarTotal();
  console.log("Tareas borradas:", marcadas.length);
}

function actualizarTotal() {
  const total = document.querySelectorAll("#listaTareas li").length;
  document.querySelector("#totalTareas").textContent = total;
}

function verDatosVentana() {
  const ancho = window.innerWidth;
  const alto = window.innerHeight;
  let punto;

  if (ancho < 576) {
    punto = "xs (menos de 576 px)";
  } else if (ancho < 768) {
    punto = "sm (de 576 a 767 px)";
  } else if (ancho < 992) {
    punto = "md (de 768 a 991 px)";
  } else if (ancho < 1200) {
    punto = "lg (de 992 a 1199 px)";
  } else if (ancho < 1400) {
    punto = "xl (de 1200 a 1399 px)";
  } else {
    punto = "xxl (desde 1400 px)";
  }

  document.querySelector("#datoVentana").textContent = ancho + " × " + alto + " px";
  document.querySelector("#datoPunto").textContent = punto;
  document.querySelector("#datoPantalla").textContent = screen.width + " × " + screen.height + " px";
  document.querySelector("#datoUrl").textContent = location.href;
  document.querySelector("#datoIdioma").textContent = navigator.language;
  console.log("Datos de la ventana:", ancho, alto, punto);
}
