const consulta = document.querySelector("#consulta");
const datos = document.querySelector("#datos");
const parametros = new URLSearchParams(location.search);

consulta.textContent = location.search || "(nada)";
console.log("Consulta GET:", location.search);

for (const [campo, valor] of parametros) {
  const fila = document.createElement("tr");
  const titulo = document.createElement("th");
  const contenido = document.createElement("td");

  titulo.scope = "row";
  titulo.textContent = campo;
  contenido.textContent = valor;
  fila.append(titulo, contenido);
  datos.append(fila);
}

if (datos.rows.length === 0) {
  document.querySelector("#sinDatos").hidden = false;
  document.querySelector("#tablaDatos").hidden = true;
}

console.log("Datos recibidos:", datos.rows.length);
