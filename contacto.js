const formulario = document.getElementById("formulario-contacto");
const mensaje = document.getElementById("mensaje-contacto");
const contador = document.getElementById("contador-contacto");
const estado = document.getElementById("estado-contacto");

const campos = [
    { id: "nombre-contacto", revisar: (campo) => campo.value.trim() ? "" : "El nombre es obligatorio." },
    { id: "correo-contacto", revisar: (campo) => !campo.value ? "El correo es obligatorio." : campo.validity.typeMismatch ? "Escribe un correo electrónico válido." : "" },
    { id: "telefono-contacto", revisar: (campo) => campo.validity.patternMismatch ? "Usa el formato 809-000-0000." : "" },
    { id: "motivo-contacto", revisar: (campo) => campo.value ? "" : "El motivo es obligatorio." },
    { id: "fecha-contacto", revisar: (campo) => campo.validity.valid ? "" : "Escribe una fecha válida." },
    { id: "personas-contacto", revisar: (campo) => campo.validity.valid ? "" : "Escribe un número entero mayor que cero." },
    { id: "mensaje-contacto", revisar: (campo) => !campo.value.trim() ? "El mensaje es obligatorio." : campo.value.trim().length < 10 ? "Escribe al menos 10 caracteres." : "" },
    { id: "aceptacion-contacto", revisar: (campo) => campo.checked ? "" : "Debes aceptar para continuar." }
].map(({ id, revisar }) => ({ control: document.getElementById(id), revisar }));

const opcionesViaje = [...formulario.querySelectorAll('[name="viaje"]')];
campos.push({
    control: opcionesViaje[0],
    revisar: () => opcionesViaje.some((opcion) => opcion.checked) ? "" : "Elige una opción."
});

for (const campo of campos) {
    const { control } = campo;
    const error = document.createElement("p");
    error.className = "contacto-error";
    error.id = `${control.id || "viaje-contacto"}-error`;
    error.hidden = true;
    control.closest(".contacto-campo").append(error);
    campo.error = error;
    campo.descripcion = control.getAttribute("aria-describedby") || "";
}

function mostrarError(campo, texto) {
    const { control, error, descripcion } = campo;
    error.textContent = texto;
    error.hidden = !texto;
    if (texto) {
        control.setAttribute("aria-invalid", "true");
    } else {
        control.removeAttribute("aria-invalid");
    }
    const referencias = [descripcion, texto ? error.id : ""].filter(Boolean).join(" ");
    if (referencias) {
        control.setAttribute("aria-describedby", referencias);
    } else {
        control.removeAttribute("aria-describedby");
    }
}

function actualizarContador() {
    contador.textContent = `${mensaje.value.length} / 500`;
}

formulario.addEventListener("input", (evento) => {
    actualizarContador();
    estado.textContent = "";
    const campo = campos.find(({ control }) =>
        control === evento.target || (control.name === "viaje" && evento.target.name === "viaje")
    );
    if (campo && !campo.error.hidden) mostrarError(campo, campo.revisar(campo.control));
});

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    estado.textContent = "";
    let primerError;

    for (const campo of campos) {
        const texto = campo.revisar(campo.control);
        mostrarError(campo, texto);
        if (texto && !primerError) primerError = campo.control;
    }

    if (primerError) {
        primerError.focus();
        return;
    }

    const nombre = document.getElementById("nombre-contacto").value.trim();
    formulario.reset();
    actualizarContador();
    estado.textContent = `¡Gracias, ${nombre}! Los datos son válidos. Este formulario es una demostración.`;
});

formulario.addEventListener("reset", () => {
    for (const campo of campos) mostrarError(campo, "");
    estado.textContent = "";
    requestAnimationFrame(actualizarContador);
});

formulario.noValidate = true;
document.getElementById("enviar-contacto").disabled = false;
actualizarContador();
