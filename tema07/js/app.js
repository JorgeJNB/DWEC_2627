console.log("app.js cargado");

function pintarLista(selector, textos) {
  const lista = document.querySelector(selector);
  lista.textContent = "";

  textos.forEach((texto) => {
    const li = document.createElement("li");
    li.classList.add("list-group-item");
    li.textContent = texto;
    lista.append(li);
  });
}

function calcularPrecio(base, iva = 21, descuento = 0) {
  const conDescuento = base - base * descuento / 100;
  return conDescuento + conDescuento * iva / 100;
}

function formatearEuros(cantidad) {
  return cantidad.toFixed(2) + " €";
}

function mostrarPrecio() {
  const baseTexto = document.querySelector("#base").value;
  const iva = Number(document.querySelector("#iva").value);
  const campoDescuento = document.querySelector("#descuento");
  const descuentoTexto = campoDescuento.value;
  const base = Number(baseTexto);
  const descuento = Number(descuentoTexto);
  const error = document.querySelector("#error1");

  let mensaje = "";
  if (baseTexto === "" || !Number.isFinite(base) || base < 0) {
    mensaje = "Escribe un precio base mayor o igual que cero.";
  } else if (campoDescuento.validity.badInput || !Number.isFinite(descuento) || descuento < 0 || descuento > 100) {
    mensaje = "El descuento tiene que estar entre 0 y 100.";
  }

  error.textContent = mensaje;
  if (mensaje !== "") {
    error.classList.remove("d-none");
    pintarLista("#salida1", []);
    console.log("Error al calcular el precio:", mensaje);
    return;
  }

  error.classList.add("d-none");
  const total = descuentoTexto === "" ? calcularPrecio(base, iva) : calcularPrecio(base, iva, descuento);
  pintarLista("#salida1", [
    "Precio sin IVA: " + formatearEuros(base),
    "Descuento: " + descuento + " %",
    "IVA: " + iva + " %",
    "Precio final: " + formatearEuros(total)
  ]);
  console.log("Precio final:", total);
}

const peliculas = [
  { titulo: "El laberinto del fauno", anio: 2006, duracion: 118 },
  { titulo: "Coco", anio: 2017, duracion: 105 },
  { titulo: "Interstellar", anio: 2014, duracion: 169 },
  { titulo: "Regreso al futuro", anio: 1985, duracion: 116 },
  { titulo: "Parásitos", anio: 2019, duracion: 132 },
  { titulo: "Toy Story", anio: 1995, duracion: 81 }
];

function comoTexto(pelicula) {
  return pelicula.titulo + " (" + pelicula.anio + ") · " + pelicula.duracion + " min";
}

function verTitulos() {
  const titulos = peliculas.map((pelicula) => pelicula.titulo);
  pintarLista("#salida2", titulos);
  document.querySelector("#mensaje2").textContent = titulos.length + " títulos.";
  console.log("Títulos:", titulos);
}

function verLargas() {
  const largas = peliculas.filter((pelicula) => pelicula.duracion > 120);
  pintarLista("#salida2", largas.map((pelicula) => comoTexto(pelicula)));
  document.querySelector("#mensaje2").textContent = largas.length + " películas duran más de 2 horas.";
  console.log("Películas largas:", largas);
}

function ordenarPorAnio() {
  // sort cambia el array que recibe, por eso se usa una copia.
  const ordenadas = [...peliculas].sort((a, b) => a.anio - b.anio);
  pintarLista("#salida2", ordenadas.map((pelicula) => comoTexto(pelicula)));
  document.querySelector("#mensaje2").textContent = "De la más antigua a la más reciente.";
  console.log("Películas ordenadas:", ordenadas);
}

function verDuracionTotal() {
  const minutos = peliculas.reduce((total, pelicula) => total + pelicula.duracion, 0);
  pintarLista("#salida2", [minutos + " minutos de películas"]);
  document.querySelector("#mensaje2").textContent = "La suma de las seis duraciones.";
  console.log("Duración total:", minutos);
}

function buscarAntigua() {
  const antigua = peliculas.find((pelicula) => pelicula.anio < 1990);
  const mensaje = document.querySelector("#mensaje2");

  if (antigua === undefined) {
    pintarLista("#salida2", []);
    mensaje.textContent = "No hay películas anteriores a 1990.";
  } else {
    pintarLista("#salida2", [comoTexto(antigua)]);
    mensaje.textContent = "Primera película anterior a 1990.";
  }
  console.log("Película anterior a 1990:", antigua);
}

const numeros = [3, -1, 4, -1, 5, 9];
document.querySelector("#numeros3").textContent = "const numeros = [" + numeros.join(", ") + "];";

function transformar(lista, operacion) {
  const resultado = [];
  for (const numero of lista) {
    resultado.push(operacion(numero));
  }
  return resultado;
}

function mostrar3(nombre, resultado, conMap) {
  const salida = document.querySelector("#salida3");
  salida.textContent = "";
  const lineas = [
    nombre + " → [" + resultado.join(", ") + "]",
    "con map → [" + conMap.join(", ") + "]",
    "numeros → [" + numeros.join(", ") + "] (no cambia)"
  ];

  lineas.forEach((linea) => {
    const p = document.createElement("p");
    p.classList.add("mb-1");
    p.textContent = linea;
    salida.append(p);
  });
}

function verDobles() {
  const resultado = transformar(numeros, (n) => n * 2);
  mostrar3("dobles", resultado, numeros.map((n) => n * 2));
  console.log("Dobles:", resultado);
}

function verCuadrados() {
  const resultado = transformar(numeros, (n) => n ** 2);
  mostrar3("cuadrados", resultado, numeros.map((n) => n ** 2));
  console.log("Cuadrados:", resultado);
}

function verAbsolutos() {
  const resultado = transformar(numeros, Math.abs);
  mostrar3("valores absolutos", resultado, numeros.map((n) => Math.abs(n)));
  console.log("Valores absolutos:", resultado);
}

function crearContador(paso = 1) {
  let cuenta = 0;

  return () => {
    cuenta += paso;
    return cuenta;
  };
}

const contarDeUno = crearContador();
const contarDeCinco = crearContador(5);

function sumarUno() {
  const valor = contarDeUno();
  document.querySelector("#cuenta1").textContent = valor;
  console.log("Contador de uno en uno:", valor);
}

function sumarCinco() {
  const valor = contarDeCinco();
  document.querySelector("#cuenta5").textContent = valor;
  console.log("Contador de cinco en cinco:", valor);
}
