
    $ErrorActionPreference = 'Stop'

    $carpeta = if ($PSScriptRoot) { $PSScriptRoot } else { (Get-Location).Path }
    $rutaXml = Join-Path $carpeta 'xml\datos.xml'
    $rutaXsl = Join-Path $carpeta 'xml\catalogo.xsl'
    $rutaHtml = Join-Path $carpeta 'catalog.html'

    $xslt = New-Object System.Xml.Xsl.XslCompiledTransform
    $xslt.Load($rutaXsl)

    $configXml = New-Object System.Xml.XmlReaderSettings
    $configXml.DtdProcessing = [System.Xml.DtdProcessing]::Ignore

    $configHtml = $xslt.OutputSettings.Clone()
    $configHtml.Encoding = [System.Text.UTF8Encoding]::new($false)

    $lector = [System.Xml.XmlReader]::Create($rutaXml, $configXml)
    $memoria = New-Object System.IO.MemoryStream

    try {
        $escritor = [System.Xml.XmlWriter]::Create($memoria, $configHtml)
        try {
            $argumentos = New-Object System.Xml.Xsl.XsltArgumentList
            $xslt.Transform($lector, $argumentos, $escritor)
        }
        finally {
            $escritor.Dispose()
        }

        [System.IO.File]::WriteAllBytes($rutaHtml, $memoria.ToArray())
        Write-Host "Catalogo actualizado: $rutaHtml"
    }
    finally {
        $lector.Dispose()
        $memoria.Dispose()
    }
