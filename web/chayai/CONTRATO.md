# CHAYAI Resort & Spa — DEMO NO INTEGRABLE
Rama: demo/chayai-resort-spa. Exclusivamente para presentar un concepto de marca. No abrir PR hacia develop/master, no fusionar, no etiquetar ni publicar releases. No es web oficial. La rama se podrá extraer a un repositorio propio.
## Prompt y contrato
Actuar como director creativo UX/UI y arquitecto frontend. Analizar fotografías y marca CHAYAI, aplicar los principios de frontend-design, web-artifacts-builder y webapp-testing (https://github.com/anthropics/skills). Crear una identidad propia basada en agua, naturaleza y curvas. Paleta: #102d46 #1685a8 #42a6bd #344e41 #c9bca6 #f5f7f4; tipografía Georgia y system sans. No inventar servicios, apertura, precios, reservas ni ubicación. Ilustraciones conceptuales identificadas como tales.
RF-01 portada; RF-02 significado según publicación; RF-03 visión conceptual; RF-04 construcción según capturas; RF-05 navegación adaptable y accesible; RF-06 Instagram; RF-07 separación realidad/concepto. Sin formularios, cookies, rastreo, API adicional ni dependencias.
## Aislamiento
Único cambio de infraestructura: copiar web/chayai a web/dist/chayai durante build. Mantener Worker, CSP, configuración, dashboard y datos existentes intactos. Preview de rama solo, ruta /chayai/index.html. No ejecutar wrangler deploy. Si Cloudflare no devuelve URL, comprobar Workers Builds > Previews. noindex no equivale a control de acceso.
## Validación
Ejecutar npm --prefix web ci y npm --prefix web run check; inspeccionar preview en 320, 390 y 1440 px, enlaces y foco. No afirmar despliegue o pruebas remotas hasta verificarlas. La C gráfica es una reinterpretación pendiente de aprobación; no es el archivo original. Las fotos aportadas no se redistribuyen en la rama hasta confirmar permiso y disponer de transferencia binaria. El proyecto está representado por dibujos conceptuales.

## Registro de preview
- 2026-12-03: reintento de compilación tras ajustar la configuración de Cloudflare. Sin cambios funcionales ni de producción.
