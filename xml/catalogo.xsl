<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
    <xsl:output method="html" encoding="UTF-8" indent="yes"
                doctype-system="about:legacy-compat"/>

    <xsl:template match="/catalogo">
        <html lang="es">
            <head>
                <meta charset="UTF-8"/>
                <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
                <title>Catálogo · Estadías del Sur</title>
                <link rel="stylesheet" href="styles.css"/>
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

                <main>
                    <section class="catalog-section" aria-labelledby="catalogo-titulo">
                        <div class="wrap">
                            <p class="kicker">Catálogo</p>
                            <h1 id="catalogo-titulo">Explora Barahona</h1>
                            <p><xsl:value-of select="count(lugar)"/> lugares para descubrir</p>

                            <div class="catalog-grid">
                                <xsl:for-each select="lugar">
                                    <article class="catalog-card" id="{@id}" data-categoria="{@categoria}">
                                        <h2><xsl:value-of select="nombre"/></h2>
                                        <p class="catalog-location"><xsl:value-of select="ubicacion"/></p>
                                        <p><xsl:value-of select="descripcion"/></p>
                                        <a href="{normalize-space(fuente)}">
                                            <xsl:text>Consultar fuente: </xsl:text>
                                            <xsl:value-of select="fuente/@nombre"/>
                                        </a>
                                    </article>
                                </xsl:for-each>
                            </div>
                        </div>
                    </section>
                </main>
            </body>
        </html>
    </xsl:template>
</xsl:stylesheet>