<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
                xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

    <xsl:output method="html" encoding="UTF-8" indent="yes"
                doctype-system="about:legacy-compat"/>

    <xsl:template match="/catalogo">
        <html lang="es">
            <head>
                <meta charset="UTF-8"/>
                <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
                <title>Catálogo · Estadías del Sur</title>
                <link rel="stylesheet" href="styles.css"/>
                <link rel="stylesheet" href="catalogo.css"/>
                <script src="catalogo.js" defer="defer"></script>
            <link rel="stylesheet" href="cierre.css" />
</head>
            <body>
                <header class="site-header">
                    <div class="wrap nav-bar">
                        <a class="brand" href="index.html">
                            <span class="brand-photo">
                                <img src="img/logo-mirador.jpg" alt="" width="48" height="48"/>
                            </span>
                            <span class="brand-text">
                                Estadías <em>del Sur</em>
                                <small>Alojamientos · Restaurantes · Balnearios</small>
                            </span>
                        </a>

                        <nav class="main-nav" aria-label="Navegación principal">
                            <ul>
                                <li><a href="index.html">Inicio</a></li>
                                <li><a href="about.html">Sobre la guía</a></li>
                                <li><a href="catalog.html" aria-current="page">Catálogo</a></li>
                                <li><a href="contact.html">Contacto</a></li>
                            </ul>
                        </nav>
                    </div>
                </header>

                <main class="catalog-section">
                    <div class="wrap">
                        <section class="catalog-hero" aria-labelledby="catalogo-titulo">
                            <nav aria-label="Ubicación en el sitio">
                                <a href="index.html">Inicio</a>
                                <span aria-hidden="true"> / </span>
                                <span aria-current="page">Catálogo</span>
                            </nav>
                            <p class="kicker">Catálogo de lugares</p>
                            <h1 id="catalogo-titulo">Encuentra tu lugar</h1>
                            <p>Filtra por categoría o busca por nombre.</p>
                        </section>

                        <div id="catalog-tools" class="catalog-tools" hidden="hidden">
                            <div class="catalog-filters" role="group" aria-label="Filtrar por categoría">
                                <button type="button" data-filtro="todos" aria-pressed="true">
                                    <xsl:text>Todos </xsl:text>
                                    <span><xsl:value-of select="count(lugar)"/></span>
                                </button>
                                <button type="button" data-filtro="alojamientos" aria-pressed="false">
                                    <xsl:text>Alojamientos </xsl:text>
                                    <span><xsl:value-of select="count(lugar[@categoria='alojamientos'])"/></span>
                                </button>
                                <button type="button" data-filtro="restaurantes" aria-pressed="false">
                                    <xsl:text>Restaurantes </xsl:text>
                                    <span><xsl:value-of select="count(lugar[@categoria='restaurantes'])"/></span>
                                </button>
                                <button type="button" data-filtro="balnearios" aria-pressed="false">
                                    <xsl:text>Balnearios </xsl:text>
                                    <span><xsl:value-of select="count(lugar[@categoria='balnearios'])"/></span>
                                </button>
                                <button type="button" data-filtro="excursiones" aria-pressed="false">
                                    <xsl:text>Excursiones </xsl:text>
                                    <span><xsl:value-of select="count(lugar[@categoria='excursiones'])"/></span>
                                </button>
                            </div>

                            <div class="catalog-search">
                                <label for="buscar-lugar">Buscar un lugar</label>
                                <input id="buscar-lugar" type="search" placeholder="Ej. San Rafael"/>
                            </div>
                        </div>

                        <p id="catalog-count" role="status">
                            <xsl:value-of select="count(lugar)"/>
                            <xsl:text> lugares para descubrir</xsl:text>
                        </p>
                        <p id="catalog-empty" hidden="hidden">
                            No hay lugares que coincidan con esta búsqueda.
                        </p>
<div class="catalog-resumen" role="region"
     aria-labelledby="catalog-resumen-titulo" tabindex="0">
    <table id="tabla-lugares">
        <caption>
            <strong id="catalog-resumen-titulo">Resumen de lugares de la guía</strong>
            <small>
                <xsl:value-of select="count(/catalogo/lugar)"/>
                <xsl:text> lugares, ordenados por categoría</xsl:text>
            </small>
        </caption>
        <thead>
            <tr>
                <th scope="col">Lugar</th>
                <th scope="col">Categoría</th>
                <th scope="col">Municipio</th>
                <th scope="col">Dirección</th>
                <th scope="col">Ideal para</th>
            </tr>
        </thead>
        <tbody>
            <xsl:for-each select="/catalogo/lugar">
                <xsl:sort select="@categoria"/>
                <xsl:sort select="nombre" lang="es"/>
                <tr data-lugar="{@id}">
                    <th scope="row"><xsl:value-of select="nombre"/></th>
                    <td>
                        <xsl:choose>
                            <xsl:when test="@categoria = 'alojamientos'">Alojamiento</xsl:when>
                            <xsl:when test="@categoria = 'balnearios'">Río y balneario</xsl:when>
                            <xsl:when test="@categoria = 'excursiones'">Excursión</xsl:when>
                            <xsl:when test="@categoria = 'restaurantes'">Restaurante</xsl:when>
                            <xsl:otherwise><xsl:value-of select="@categoria"/></xsl:otherwise>
                        </xsl:choose>
                    </td>
                    <td><xsl:value-of select="ubicacion"/></td>
                    <td>
                        <xsl:choose>
                            <xsl:when test="normalize-space(direccion)">
                                <xsl:value-of select="direccion"/>
                            </xsl:when>
                            <xsl:otherwise>Dirección por confirmar con el local</xsl:otherwise>
                        </xsl:choose>
                    </td>
                    <td><xsl:value-of select="ideal"/></td>
                </tr>
            </xsl:for-each>
        </tbody>
    </table>
</div>

                        <div class="catalog-grid">
                            <xsl:apply-templates select="lugar"/>
                        </div>
                    </div>

                    <dialog id="catalog-dialog" class="ficha-modal" aria-labelledby="ficha-titulo">
                        <div class="ficha-contenido">
                            <form method="dialog" class="ficha-cierre">
                                <button type="submit" aria-label="Cerrar ficha" autofocus="autofocus">×</button>
                            </form>

                            <div class="ficha-media">
                                <img id="ficha-foto" class="ficha-foto" alt=""/>
                            </div>

                            <div class="ficha-texto">
                                <span id="ficha-categoria" class="ficha-categoria"></span>
                                <h2 id="ficha-titulo"></h2>
                                <p id="ficha-descripcion" class="ficha-descripcion"></p>

                                <dl class="ficha-datos">
                                    <div>
                                        <dt>Municipio o zona</dt>
                                        <dd id="ficha-ubicacion"></dd>
                                    </div>
                                    <div>
                                        <dt>Dirección</dt>
                                        <dd id="ficha-direccion"></dd>
                                    </div>
                                    <div>
                                        <dt>Ideal para</dt>
                                        <dd id="ficha-ideal"></dd>
                                    </div>
                                </dl>

                                <div class="ficha-enlaces">
                                    <a id="ficha-mapa" class="ficha-mapa" target="_blank" rel="noopener">
                                        Cómo llegar
                                    </a>
                                    <a id="ficha-fuente" class="ficha-fuente" target="_blank" rel="noopener">
                                        Consultar fuente
                                    </a>
                                </div>
                            </div>
                        </div>
                    </dialog>
                </main>

<footer class="site-footer">
        <div class="wrap footer-grid">
            <div>
                <a class="brand footer-brand" href="index.html">
                    <span class="brand-photo">
                        <img src="img/logo-mirador.jpg" alt="" width="48" height="48" />
                    </span>
                    <span class="brand-text">
                        Estadías <em>del Sur</em>
                        <small>Alojamientos · Restaurantes · Balnearios</small>
                    </span>
                </a>
                <p>Alojamientos, mesas y ríos del sur dominicano, reunidos en una guía hecha con cariño desde Barahona.</p>
            </div>

            <nav aria-label="Navegación del pie de página">
                <h2>Navegación</h2>
                <ul>
                    <li><a href="index.html">Inicio</a></li>
                    <li><a href="about.html">Sobre la guía</a></li>
                    <li><a href="catalog.html">Catálogo</a></li>
                    <li><a href="contact.html">Contacto</a></li>
                </ul>
            </nav>

            <nav aria-label="Categorías del pie de página">
                <h2>Categorías</h2>
                <ul>
                    <li><a href="catalog.html?categoria=alojamientos">Alojamientos</a></li>
                    <li><a href="catalog.html?categoria=restaurantes">Restaurantes</a></li>
                    <li><a href="catalog.html?categoria=balnearios">Ríos y balnearios</a></li>
                    <li><a href="catalog.html?categoria=excursiones">Excursiones</a></li>
                </ul>
            </nav>
        </div>

        <div class="wrap footer-bottom">
            <p>© 2026 Estadías del Sur · Proyecto académico UCATEBA</p>
        </div>
    </footer>
</body>
        </html>
    </xsl:template>

    <xsl:template match="lugar">
        <article class="catalog-card" id="{@id}"
                 data-categoria="{@categoria}"
                 data-direccion="{direccion}"
                 data-ideal="{ideal}">
            <xsl:if test="foto/@archivo">
                <img class="catalog-photo" src="img/{foto/@archivo}"
                     alt="{foto/@alt}" loading="lazy"/>
            </xsl:if>

            <h2><xsl:value-of select="nombre"/></h2>
            <p class="catalog-location"><xsl:value-of select="ubicacion"/></p>
            <p class="catalog-description"><xsl:value-of select="descripcion"/></p>

            <button class="catalog-ver-ficha" type="button" hidden="hidden"
                    aria-haspopup="dialog" aria-label="Ver ficha de {nombre}">
                Ver ficha <span aria-hidden="true">→</span>
            </button>

            <a class="catalog-source" href="{normalize-space(fuente)}">
                <xsl:text>Consultar fuente: </xsl:text>
                <xsl:value-of select="fuente/@nombre"/>
            </a>
        </article>
    </xsl:template>
</xsl:stylesheet>
