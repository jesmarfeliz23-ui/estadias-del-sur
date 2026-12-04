const herramientas = document.getElementById("catalog-tools");
const botones = [...herramientas.querySelectorAll("[data-filtro]")];
const buscador = document.getElementById("buscar-lugar");
const contador = document.getElementById("catalog-count");
const vacio = document.getElementById("catalog-empty");
const fichas = [...document.querySelectorAll(".catalog-card")];

const categoriaUrl = new URLSearchParams(location.search).get("categoria");
let categoria = botones.some((boton) => boton.dataset.filtro === categoriaUrl)
    ? categoriaUrl
    : "todos";

function normalizar(texto) {
    return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function actualizar() {
    const busqueda = normalizar(buscador.value.trim());
    let visibles = 0;

    for (const ficha of fichas) {
        const coincideCategoria = categoria === "todos" || ficha.dataset.categoria === categoria;
        const coincideBusqueda = normalizar(ficha.textContent).includes(busqueda);
        ficha.hidden = !(coincideCategoria && coincideBusqueda);
        if (!ficha.hidden) {
            visibles++;
        }
    }

    for (const boton of botones) {
        boton.setAttribute("aria-pressed", String(boton.dataset.filtro === categoria));
    }

    contador.textContent = `Mostrando ${visibles} de ${fichas.length} lugares`;
    vacio.hidden = visibles !== 0;
}

for (const boton of botones) {
    boton.addEventListener("click", () => {
        categoria = boton.dataset.filtro;
        actualizar();
    });
}

buscador.addEventListener("input", actualizar);
herramientas.hidden = false;
actualizar();