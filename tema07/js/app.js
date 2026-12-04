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

class Alumno {
  constructor(nombre, curso) {
    this.nombre = nombre;
    this.curso = curso;
    this.notas = [];
  }

  anadirNota(nota) {
    if (!Number.isFinite(nota) || nota < 0 || nota > 10) {
      return false;
    }

    this.notas.push(nota);
    return true;
  }

  media() {
    if (this.notas.length === 0) {
      return 0;
    }

    const suma = this.notas.reduce((total, nota) => total + nota, 0);
    return suma / this.notas.length;
  }

  presentarse() {
    return this.nombre + ", de " + this.curso;
  }
}

class AlumnoFCT extends Alumno {
  constructor(nombre, curso, empresa) {
    super(nombre, curso);
    this.empresa = empresa;
  }

  presentarse() {
    return super.presentarse() + ", en prácticas en " + this.empresa;
  }
}

const lucia = new Alumno("Lucía Martín", "2.º DAW");
lucia.anadirNota(7);
lucia.anadirNota(9);

const pablo = new AlumnoFCT("Pablo Ruiz", "2.º DAW", "TecnoSur");
pablo.anadirNota(6);
pablo.anadirNota(8.5);

const alumnos = [lucia, pablo];

function pintarAlumnos() {
  const contenedor = document.querySelector("#listaAlumnos");
  contenedor.textContent = "";

  alumnos.forEach((alumno) => {
    const columna = document.createElement("div");
    columna.classList.add("col-12", "col-md-6", "col-xl-4");

    const tarjeta = document.createElement("div");
    tarjeta.classList.add("border", "rounded", "p-2", "h-100");

    const frase = document.createElement("p");
    frase.classList.add("mb-1");
    frase.textContent = alumno.presentarse();

    const media = document.createElement("span");
    media.classList.add("badge", "me-1");
    if (alumno.notas.length === 0) {
      media.classList.add("text-bg-secondary");
      media.textContent = "Sin notas";
    } else {
      media.classList.add(alumno.media() >= 5 ? "text-bg-success" : "text-bg-danger");
      media.textContent = `Media ${alumno.media().toFixed(2)}`;
    }

    tarjeta.append(frase, media);

    if (alumno instanceof AlumnoFCT) {
      const fct = document.createElement("span");
      fct.classList.add("badge", "text-bg-info");
      fct.textContent = "FCT";
      tarjeta.append(fct);
    }

    columna.append(tarjeta);
    contenedor.append(columna);
  });

  document.querySelector("#totalAlumnos").textContent = alumnos.length;
}

function crearAlumno() {
  const nombreCampo = document.querySelector("#nombre5");
  const cursoCampo = document.querySelector("#curso5");
  const empresaCampo = document.querySelector("#empresa5");
  const notasCampo = document.querySelector("#notas5");
  const nombre = nombreCampo.value.trim();
  const curso = cursoCampo.value;
  const empresa = empresaCampo.value.trim();
  const textoNotas = notasCampo.value.trim();
  const notas = textoNotas === "" ? [] : textoNotas.split(",").map((texto) => {
    const nota = texto.trim();
    return nota === "" ? NaN : Number(nota);
  });

  const error = document.querySelector("#error5");
  let mensaje = "";
  if (nombre === "") {
    mensaje = "Escribe el nombre del alumno.";
  } else if (notas.some((nota) => !Number.isFinite(nota) || nota < 0 || nota > 10)) {
    mensaje = "Las notas tienen que ser números entre 0 y 10 separados por comas.";
  }

  error.textContent = mensaje;
  if (mensaje !== "") {
    error.classList.remove("d-none");
    console.log("Error al crear el alumno:", mensaje);
    return;
  }

  const alumno = empresa === "" ? new Alumno(nombre, curso) : new AlumnoFCT(nombre, curso, empresa);
  notas.forEach((nota) => alumno.anadirNota(nota));
  alumnos.push(alumno);

  error.classList.add("d-none");
  nombreCampo.value = "";
  cursoCampo.selectedIndex = 0;
  empresaCampo.value = "";
  notasCampo.value = "";
  pintarAlumnos();
  console.log("Alumno añadido:", alumno.presentarse());
}

pintarAlumnos();

function diasHasta(fecha) {
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const destino = new Date(fecha);
  destino.setHours(0, 0, 0, 0);

  const milisegundosPorDia = 24 * 60 * 60 * 1000;
  return Math.round((destino - hoy) / milisegundosPorDia);
}

function mostrarDias() {
  const valor = document.querySelector("#fecha6").value;
  const salida = document.querySelector("#salida6a");

  if (valor === "") {
    salida.textContent = "Elige una fecha.";
    console.log(salida.textContent);
    return;
  }

  const [anio, mes, dia] = valor.split("-").map((parte) => Number(parte));
  const fecha = new Date(anio, mes - 1, dia);
  // Date interpreta los años de 0 a 99 como 1900 a 1999.
  if (anio < 100) {
    fecha.setFullYear(anio, mes - 1, dia);
  }

  const dias = diasHasta(fecha);
  const fechaLarga = fecha.toLocaleDateString("es-ES", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  });

  if (dias === 0) {
    salida.textContent = "Es hoy: " + fechaLarga + ".";
  } else if (dias > 0) {
    const espera = dias === 1 ? "Falta 1 día" : "Faltan " + dias + " días";
    salida.textContent = espera + ": será " + fechaLarga + ".";
  } else {
    const pasado = dias === -1 ? "1 día" : Math.abs(dias) + " días";
    salida.textContent = "Fue hace " + pasado + ": " + fechaLarga + ".";
  }
  console.log("Días hasta la fecha:", dias);
}

function iniciales(nombreCompleto) {
  return nombreCompleto.trim().split(" ")
    .filter((palabra) => palabra !== "")
    .map((palabra) => palabra[0].toUpperCase())
    .join("");
}

function crearUsuario(nombreCompleto) {
  const numero = Math.floor(Math.random() * 1000);
  return iniciales(nombreCompleto).toLowerCase() + String(numero).padStart(3, "0");
}

function mostrarIniciales() {
  const nombre = document.querySelector("#nombre6").value.trim();
  const salida = document.querySelector("#salida6b");
  if (nombre === "") {
    salida.textContent = "Escribe un nombre.";
  } else {
    salida.textContent = "Iniciales: " + iniciales(nombre) + " · usuario: " + crearUsuario(nombre);
  }
  console.log(salida.textContent);
}
