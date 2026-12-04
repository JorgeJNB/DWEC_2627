const form = document.querySelector("#inscripcion");
const email = document.querySelector("#email");
const email2 = document.querySelector("#email2");
const comentarios = document.querySelector("#comentarios");
const contador = document.querySelector("#contador");
const nivel = document.querySelector("#nivel");
const valorNivel = document.querySelector("#valorNivel");
const avisoResumen = document.querySelector("#avisoResumen");
const resumen = document.querySelector("#resumen");
const radiosTaller = form.querySelectorAll('input[name="taller"]');

const OBLIGATORIOS = {
  nombre: "Escribe tu nombre y apellidos.",
  email: "Escribe tu correo electrónico.",
  email2: "Repite tu correo electrónico.",
  nacimiento: "Indica tu fecha de nacimiento.",
  modalidad: "Elige una modalidad.",
  taller: "Elige un taller.",
  condiciones: "Acepta las condiciones para continuar."
};

console.log("Formulario cargado");

function mostrarError(campo, mensaje) {
  campo.classList.add("is-invalid");
  campo.setAttribute("aria-invalid", "true");
  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = mensaje;
  aviso.classList.add("d-block");
}

function quitarError(campo) {
  const campos = campo.type === "radio" ? radiosTaller : [campo];
  campos.forEach((elemento) => {
    elemento.classList.remove("is-invalid");
    elemento.removeAttribute("aria-invalid");
  });

  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = "";
  aviso.classList.remove("d-block");
}

function mensajeDe(campo) {
  const estado = campo.validity;

  if (estado.valueMissing) {
    return OBLIGATORIOS[campo.name || campo.id];
  }
  if (estado.typeMismatch) {
    return "Escribe un correo electrónico válido.";
  }
  if (estado.tooShort) {
    return "Escribe al menos " + campo.minLength + " caracteres.";
  }
  if (estado.patternMismatch || estado.rangeUnderflow || estado.rangeOverflow || estado.tooLong) {
    return campo.title;
  }
  return campo.validationMessage;
}

function comprobarCorreos() {
  let mensaje = "";
  if (email2.value && email2.value !== email.value) {
    mensaje = "Los dos correos no coinciden.";
  }
  email2.setCustomValidity(mensaje);
}

function actualizarContador() {
  contador.textContent = comentarios.value.length + " de " + comentarios.maxLength + " caracteres";
}

function actualizarNivel() {
  valorNivel.value = nivel.value;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  comprobarCorreos();

  let primerError = null;
  e.target.querySelectorAll("input, select, textarea").forEach((campo) => {
    if (campo.checkValidity()) {
      quitarError(campo);
    } else {
      mostrarError(campo, mensajeDe(campo));
      if (primerError === null) {
        primerError = campo;
      }
    }
  });

  if (primerError) {
    console.log("Primer campo con error:", primerError.id);
    primerError.focus();
    return;
  }

  console.log("Formulario válido. Envío por GET.");
  e.target.submit();
});

comentarios.addEventListener("input", () => {
  actualizarContador();
  console.log("Caracteres:", comentarios.value.length);
});

nivel.addEventListener("input", () => {
  actualizarNivel();
  console.log("Nivel:", nivel.value);
});

[email, email2].forEach((campo) => {
  campo.addEventListener("input", () => {
    comprobarCorreos();
    if (email2.validity.valid) {
      quitarError(email2);
    } else if (email2.classList.contains("is-invalid")) {
      mostrarError(email2, mensajeDe(email2));
    }
  });
});

const campos = form.querySelectorAll("input, select, textarea");
campos.forEach((campo) => {
  campo.addEventListener("input", () => {
    if (campo.checkValidity()) {
      quitarError(campo);
    }
  });
});

form.addEventListener("reset", () => {
  email2.setCustomValidity("");
  campos.forEach((campo) => quitarError(campo));
  resumen.replaceChildren();
  avisoResumen.textContent = "";

  // El navegador restablece los valores después del evento reset.
  setTimeout(() => {
    actualizarContador();
    actualizarNivel();
  }, 0);

  console.log("Formulario borrado");
});

document.querySelector("#verResumen").addEventListener("click", () => {
  const datos = new FormData(form);
  let total = 0;
  resumen.replaceChildren();

  for (const [campo, valor] of datos) {
    const fila = document.createElement("li");
    fila.className = "list-group-item text-break";
    fila.textContent = campo + ": " + (valor || "(vacío)");
    resumen.append(fila);
    total++;
  }

  avisoResumen.textContent = total + " datos. «Repite el correo» no aparece porque no tiene name.";
  console.log("Datos en el resumen:", total);
});
