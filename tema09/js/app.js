console.log("app.js cargado");

const registro1 = document.querySelector("#registro1");
const registro3 = document.querySelector("#registro3");
const teclas = document.querySelector("#teclas");
const tecla = document.querySelector("#tecla");
const codigo = document.querySelector("#codigo");
const mayus = document.querySelector("#mayus");
const ctrl = document.querySelector("#ctrl");
const alt = document.querySelector("#alt");

function anotar1(forma, texto) {
  const linea = document.createElement("li");
  linea.classList.add("list-group-item", "py-1");
  const titulo = document.createElement("strong");
  titulo.textContent = forma;
  linea.append(titulo, ": " + texto);
  registro1.append(linea);
  console.log(forma + ": " + texto);
}

function formaAtributo() {
  anotar1("atributo onclick", "manejador del HTML");
}

const btnPropiedad = document.querySelector("#btnPropiedad");
btnPropiedad.onclick = () => anotar1("propiedad .onclick", "primer manejador");
btnPropiedad.onclick = () => anotar1("propiedad .onclick", "segundo manejador");

const btnListener = document.querySelector("#btnListener");
btnListener.addEventListener("click", () => anotar1("addEventListener", "primer manejador"));
btnListener.addEventListener("click", () => anotar1("addEventListener", "segundo manejador"));

document.querySelector("#btnUnaVez").addEventListener("click", (e) => {
  anotar1("Solo una vez", "primer y único clic");
  console.log("target y currentTarget:", e.target, e.currentTarget);
  e.currentTarget.textContent = "Ya no responde";
}, { once: true });

function limpiarRegistro1() {
  registro1.textContent = "";
}

document.querySelector("#limpiar1").addEventListener("click", () => {
  limpiarRegistro1();
  console.log("Registro de clics limpio");
});

function marcar(etiqueta, pulsada) {
  etiqueta.classList.toggle("text-bg-success", pulsada);
  etiqueta.classList.toggle("text-bg-light", !pulsada);
}

teclas.addEventListener("keydown", (e) => {
  tecla.textContent = e.key;
  codigo.textContent = e.code;
  marcar(mayus, e.shiftKey);
  marcar(ctrl, e.ctrlKey);
  marcar(alt, e.altKey);
  console.log("Tecla y código:", e.key, e.code);
});

const soloCifras = document.querySelector("#soloCifras");
const aviso2 = document.querySelector("#aviso2");

soloCifras.addEventListener("keydown", (e) => {
  if (e.key.length === 1 && !/^[0-9]$/.test(e.key) && !e.ctrlKey && !e.metaKey) {
    e.preventDefault();
    aviso2.textContent = "«" + e.key + "» no es una cifra: no se escribe.";
    console.log("Tecla bloqueada:", e.key);
  } else {
    aviso2.textContent = "";
  }
});

soloCifras.addEventListener("input", (e) => {
  const valor = e.target.value;
  const cifras = valor.replace(/[^0-9]/g, "");
  if (valor !== cifras) {
    e.target.value = cifras;
    aviso2.textContent = "Solo se admiten cifras.";
    console.log("Se quitaron los caracteres que no eran cifras");
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    limpiarRegistro1();
    registro3.textContent = "";
    teclas.value = "";
    tecla.textContent = "–";
    codigo.textContent = "–";
    marcar(mayus, false);
    marcar(ctrl, false);
    marcar(alt, false);
    console.log("Escape: registros y teclado limpios");
  }
});

const verCaptura = document.querySelector("#verCaptura");
const pararEnMedio = document.querySelector("#pararEnMedio");
let ultimoEvento = null;

function anotar3(e, fase) {
  // El mismo evento pasa por las tres cajas.
  if (e !== ultimoEvento) {
    registro3.textContent = "";
    ultimoEvento = e;
  }
  const linea = document.createElement("li");
  linea.textContent = fase + " en " + e.currentTarget.id + " (target: " + e.target.id + ")";
  registro3.append(linea);
  console.log(linea.textContent);
}

document.querySelectorAll("#exterior, #medio, #interior").forEach((caja) => {
  caja.addEventListener("click", (e) => {
    if (verCaptura.checked) {
      anotar3(e, "captura");
    }
  }, true);

  caja.addEventListener("click", (e) => {
    anotar3(e, "burbujeo");
    if (pararEnMedio.checked && e.currentTarget.id === "medio") {
      e.stopPropagation();
      registro3.lastElementChild.append(" → stopPropagation()");
      console.log("El burbujeo se ha parado en medio");
    }
  });
});

const ideas = document.querySelector("#ideas");
const idea = document.querySelector("#idea");

function actualizarTotal() {
  const hechas = ideas.querySelectorAll(".text-decoration-line-through").length;
  document.querySelector("#totalIdeas").textContent = hechas + " de " + ideas.children.length;
}

function crearIdea(texto) {
  const fila = document.createElement("li");
  const titulo = document.createElement("span");
  const boton = document.createElement("button");

  fila.classList.add("list-group-item", "d-flex", "align-items-center", "gap-2");
  titulo.classList.add("flex-grow-1");
  titulo.textContent = texto;
  boton.type = "button";
  boton.classList.add("btn-close");
  boton.setAttribute("aria-label", "Borrar");

  fila.append(titulo, boton);
  ideas.append(fila);
}

document.querySelector("#formIdea").addEventListener("submit", (e) => {
  e.preventDefault();
  const texto = idea.value.trim();
  if (texto === "") {
    idea.classList.add("is-invalid");
    console.log("La idea está vacía");
    return;
  }
  idea.classList.remove("is-invalid");
  crearIdea(texto);
  e.target.reset();
  actualizarTotal();
  console.log("Idea añadida:", texto);
});

idea.addEventListener("input", (e) => {
  e.target.classList.remove("is-invalid");
});

ideas.addEventListener("click", (e) => {
  const fila = e.target.closest("li");
  if (fila === null) {
    return;
  }

  if (e.target.closest(".btn-close")) {
    fila.remove();
    console.log("Idea borrada");
  } else {
    const hecha = fila.classList.toggle("text-decoration-line-through");
    fila.classList.toggle("text-body-secondary", hecha);
    console.log("Idea marcada:", hecha);
  }
  actualizarTotal();
});

actualizarTotal();
