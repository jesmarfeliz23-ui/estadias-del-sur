function iniciarCatalogo() {
    const herramientas = document.getElementById("catalog-tools");
    const buscador = document.getElementById("buscar-lugar");
    const contador = document.getElementById("catalog-count");
    const aviso = document.getElementById("catalog-empty");
    const cuadricula = document.querySelector(".catalog-grid");
    const dialogo = document.getElementById("catalog-dialog");

    if (!herramientas || !buscador || !contador || !cuadricula) return;

    const filtros = [...herramientas.querySelectorAll("button[data-filtro]")];
    const nombresCategorias = {
        alojamientos: "Alojamiento",
        restaurantes: "Restaurante",
        balnearios: "Río y balneario",
        excursiones: "Excursión"
    };
    const favoritos = new Set(["el-quemaito", "san-rafael", "los-patos"]);
    const direccionPendiente = "Dirección por confirmar con el local";

    function normalizar(texto) {
        return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }

    function crearElemento(etiqueta, clase, texto = "") {
        const elemento = document.createElement(etiqueta);
        elemento.className = clase;
        elemento.textContent = texto;
        return elemento;
    }

    const lugares = [...cuadricula.querySelectorAll(".catalog-card")].map((tarjeta) => {
        const titulo = tarjeta.querySelector("h2");
        const zonaEnTarjeta = tarjeta.querySelector(".catalog-location");
        const descripcion = tarjeta.querySelector(".catalog-description");
        const foto = tarjeta.querySelector(".catalog-photo");
        const botonFicha = tarjeta.querySelector(".catalog-ver-ficha");
        const fuente = tarjeta.querySelector(".catalog-source");

        const nombre = titulo?.textContent.trim() ?? "";
        const ubicacion = zonaEnTarjeta?.textContent.trim() ?? "";
        const direccion = tarjeta.dataset.direccion?.trim() ?? "";
        const plan = tarjeta.dataset.ideal?.trim() ?? "";
        const categoria = tarjeta.dataset.categoria ?? "";
        const nombreCategoria = nombresCategorias[categoria] ?? "Lugar";

        const direccionParaMapa = normalizar(direccion).includes("por confirmar")
            ? ""
            : direccion;

        const consulta = [nombre, direccionParaMapa, ubicacion, "República Dominicana"]
            .filter(Boolean)
            .join(", ");

        const urlMapa =
            `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(consulta)}`;

        if (foto && titulo && zonaEnTarjeta) {
            const imagen = crearElemento("div", "catalog-imagen");
            foto.before(imagen);
            imagen.append(foto, zonaEnTarjeta);
            imagen.append(crearElemento("span", "catalog-etiqueta", nombreCategoria));

            const esFavorito = tarjeta.hasAttribute("data-favorito")
                ? ["si", "true", "1"].includes(normalizar(tarjeta.dataset.favorito.trim()))
                : favoritos.has(tarjeta.id);

            if (esFavorito) {
                imagen.append(crearElemento("span", "catalog-favorito", "★ Favorito"));
            }

            const cuerpo = crearElemento("div", "catalog-cuerpo");
            imagen.after(cuerpo);

            if (plan) cuerpo.append(crearElemento("p", "catalog-ideal", plan));
            cuerpo.append(titulo);
            if (descripcion) cuerpo.append(descripcion);
            cuerpo.append(crearElemento("p", "catalog-direccion", direccion || direccionPendiente));

            const acciones = crearElemento("div", "catalog-acciones");
            if (botonFicha) acciones.append(botonFicha);
            if (fuente) acciones.append(fuente);

            const enlaceMapa = crearElemento("a", "catalog-mapa");
            enlaceMapa.href = urlMapa;
            enlaceMapa.target = "_blank";
            enlaceMapa.rel = "noopener";
            enlaceMapa.title = `Cómo llegar a ${nombre}`;
            enlaceMapa.setAttribute(
                "aria-label",
                `Cómo llegar a ${nombre} (abre en otra pestaña)`
            );

            acciones.append(enlaceMapa);
            cuerpo.append(acciones);
        }

        return {
            tarjeta,
            nombre,
            ubicacion,
            direccion,
            plan,
            categoria,
            nombreCategoria,
            descripcion,
            foto,
            botonFicha,
            fuente,
            urlMapa,
            textoBusqueda: normalizar(
                [nombre, ubicacion, direccion, plan, nombreCategoria].join(" ")
            )
        };
    });

    const categoriaUrl = new URLSearchParams(location.search).get("categoria");
    let categoriaActiva = filtros.some((filtro) => filtro.dataset.filtro === categoriaUrl)
        ? categoriaUrl
        : "todos";

    function actualizarCatalogo() {
        const busqueda = normalizar(buscador.value).trim();
        const palabras = busqueda ? busqueda.split(/\s+/) : [];
        let visibles = 0;

        for (const lugar of lugares) {
            const coincideCategoria =
                categoriaActiva === "todos" || lugar.categoria === categoriaActiva;
            const coincideBusqueda =
                palabras.every((palabra) => lugar.textoBusqueda.includes(palabra));

            lugar.tarjeta.hidden = !(coincideCategoria && coincideBusqueda);
            if (!lugar.tarjeta.hidden) visibles++;
        }

        for (const filtro of filtros) {
            filtro.setAttribute(
                "aria-pressed",
                String(filtro.dataset.filtro === categoriaActiva)
            );
        }

        const numero = document.createElement("strong");
        numero.textContent = visibles;
        contador.replaceChildren("Mostrando ", numero, ` de ${lugares.length} lugares`);
        if (aviso) aviso.hidden = visibles > 0;
    }

    for (const filtro of filtros) {
        const categoria = filtro.dataset.filtro;
        const cantidad = categoria === "todos"
            ? lugares.length
            : lugares.filter((lugar) => lugar.categoria === categoria).length;

        const etiqueta = filtro.textContent.trim().replace(/\s*\d+\s*$/, "");
        filtro.replaceChildren(
            `${etiqueta} `,
            crearElemento("span", "catalog-filter-count", cantidad)
        );

        filtro.addEventListener("click", () => {
            categoriaActiva = categoria;
            actualizarCatalogo();
        });
    }

    buscador.placeholder = "Buscar: río, Paraíso, familia";
    buscador.addEventListener("input", actualizarCatalogo);

    const textoPortada = document.querySelector(".catalog-hero p:last-child");
    if (textoPortada) {
        textoPortada.textContent =
            "Filtra por categoría o busca por nombre, municipio o plan.";
    }

    const fila = crearElemento("div", "catalog-resultados");
    contador.before(fila);
    fila.append(contador);

    const orden = document.createElement("select");
    orden.setAttribute("aria-label", "Ordenar lugares");
    orden.add(new Option("Recomendados", "recomendados"));
    orden.add(new Option("Nombre: A–Z", "ascendente"));
    orden.add(new Option("Nombre: Z–A", "descendente"));
    fila.append(orden);

    const compararNombres = new Intl.Collator("es", { sensitivity: "base" });

    function aplicarOrden() {
        const recomendados = orden.value === "recomendados";
        cuadricula.classList.toggle("catalog-recomendados", recomendados);

        let lugaresOrdenados = lugares;
        if (!recomendados) {
            const sentido = orden.value === "ascendente" ? 1 : -1;
            lugaresOrdenados = [...lugares].sort(
                (a, b) => sentido * compararNombres.compare(a.nombre, b.nombre)
            );
        }

        cuadricula.append(...lugaresOrdenados.map((lugar) => lugar.tarjeta));
    }

    orden.addEventListener("change", aplicarOrden);
    aplicarOrden();
    actualizarCatalogo();

    herramientas.classList.add("catalog-toolbar");
    herramientas.style.position = "sticky";
    herramientas.style.top = "var(--catalog-menu-bottom, 0px)";
    herramientas.style.zIndex = "5";
    herramientas.hidden = false;

    const enlaceMenu = [...document.querySelectorAll("a[href]")].find((enlace) =>
        enlace.textContent.trim() === "Catálogo" &&
        /(?:^|\/)catalog\.html$/i.test(enlace.pathname) &&
        !enlace.closest("main, footer")
    );

    let menu = enlaceMenu?.parentElement;
    while (menu && menu !== document.body) {
        const posicion = getComputedStyle(menu).position;
        if (posicion === "sticky" || posicion === "fixed") break;
        menu = menu.parentElement;
    }

    const encabezado = menu && menu !== document.body
        ? menu
        : enlaceMenu?.closest("header") ?? document.querySelector("body > header");

    if (encabezado) {
        const ajustarPanel = () => {
            const borde = Math.max(0, Math.ceil(encabezado.getBoundingClientRect().bottom));
            herramientas.style.setProperty("--catalog-menu-bottom", `${borde}px`);
        };

        ajustarPanel();
        window.addEventListener("scroll", ajustarPanel, { passive: true });
        window.addEventListener("resize", ajustarPanel);
        if ("ResizeObserver" in window) {
            new ResizeObserver(ajustarPanel).observe(encabezado);
        }
    }

    if (!dialogo || typeof dialogo.showModal !== "function") return;

    const fotoFicha = dialogo.querySelector("#ficha-foto");
    const categoriaFicha = dialogo.querySelector("#ficha-categoria");
    const tituloFicha = dialogo.querySelector("#ficha-titulo");
    const descripcionFicha = dialogo.querySelector("#ficha-descripcion");
    const ubicacionFicha = dialogo.querySelector("#ficha-ubicacion");
    const direccionFicha = dialogo.querySelector("#ficha-direccion");
    const planFicha = dialogo.querySelector("#ficha-ideal");
    const mapaFicha = dialogo.querySelector("#ficha-mapa");
    const fuenteFicha = dialogo.querySelector("#ficha-fuente");

    if (!fotoFicha || !categoriaFicha || !tituloFicha || !descripcionFicha ||
        !ubicacionFicha || !direccionFicha || !planFicha || !mapaFicha || !fuenteFicha) {
        return;
    }

    for (const lugar of lugares) {
        const { botonFicha, fuente, foto, descripcion } = lugar;
        if (!botonFicha || !fuente || !foto || !descripcion) continue;

        botonFicha.addEventListener("click", () => {
            fotoFicha.src = foto.currentSrc || foto.src;
            fotoFicha.alt = foto.alt;
            categoriaFicha.textContent = lugar.nombreCategoria;
            categoriaFicha.dataset.categoria = lugar.categoria;
            tituloFicha.textContent = lugar.nombre;
            descripcionFicha.textContent = descripcion.textContent.trim();
            ubicacionFicha.textContent = lugar.ubicacion;
            direccionFicha.textContent = lugar.direccion || direccionPendiente;
            planFicha.textContent = lugar.plan;
            mapaFicha.href = lugar.urlMapa;
            fuenteFicha.href = fuente.href;

            dialogo.showModal();
            dialogo.scrollTop = 0;
        });

        botonFicha.hidden = false;
        fuente.hidden = true;
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarCatalogo, { once: true });
} else {
    iniciarCatalogo();
}

// Resumen de lugares del catálogo
function conectarResumenCatalogo() {
    const resumen = document.querySelector(".catalog-resumen");
    const cuadricula = document.querySelector(".catalog-grid");

    if (!resumen || !cuadricula) return;

    cuadricula.after(resumen);

    const tarjetasPorId = new Map(
        [...cuadricula.querySelectorAll(".catalog-card[id]")]
            .map((tarjeta) => [tarjeta.id, tarjeta])
    );

    const filas = [...resumen.querySelectorAll("tbody tr[data-lugar]")];

    function actualizarResumen() {
        let visibles = 0;

        for (const fila of filas) {
            const tarjeta = tarjetasPorId.get(fila.dataset.lugar);
            fila.hidden = tarjeta?.hidden ?? false;

            if (!fila.hidden) visibles++;
        }

        resumen.hidden = visibles === 0;
    }

    const observador = new MutationObserver(actualizarResumen);
    observador.observe(cuadricula, {
        subtree: true,
        attributes: true,
        attributeFilter: ["hidden"]
    });

    actualizarResumen();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", conectarResumenCatalogo, { once: true });
} else {
    conectarResumenCatalogo();
}