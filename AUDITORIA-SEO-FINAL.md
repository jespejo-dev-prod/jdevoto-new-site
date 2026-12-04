# Auditoría SEO final — jdevoto.cl

Fecha de revisión: 4 de diciembre de 2026. Fuente: archivos de rendimiento, cobertura/indexación y Core Web Vitals exportados desde Google Search Console para los últimos tres meses, más revisión del código disponible.

## Resumen ejecutivo

- Rendimiento orgánico en el gráfico diario: 1.434 clics, 28.414 impresiones y CTR calculado de 5,05% entre el 3 de septiembre y el 2 de diciembre. En periodos comparables de 28 días, el CTR bajó de 7,84% (3–30 septiembre) a 3,70% (1–28 noviembre) mientras crecían las impresiones.
- Consultas destacadas para investigar: “papel lustre” (1.285 impresiones, 0 clics; posición media 2,68) y “acoclip metálico” (137 impresiones, 0 clics; posición media 1,06). La página de papel lustre obtuvo 1.615 impresiones y 1 clic. Son oportunidades de revisión de intención y snippet; los informes no dan el cruce consulta–URL.
- Rendimiento por dispositivo: móvil 568 clics / 16.053 impresiones / CTR 3,54%; escritorio 854 / 12.227 / 6,98%. Priorizar inspección de snippets y páginas de aterrizaje móvil.
- Cobertura al 29 de noviembre: 1.980 URLs indexadas y 6.645 no indexadas de 8.625 conocidas. El grupo enviado en sitemap tenía 1.914 indexadas y 875 no indexadas; el grupo no enviado tenía 66 indexadas y 5.770 no indexadas.
- Dentro del sitemap, 760 URLs figuran como descubiertas sin indexar, 87 como `noindex` y 21 con error 5xx. Fuera del sitemap, los mayores grupos son 2.376 URLs 404, 1.641 rastreadas sin indexar, 954 `noindex` y 651 canonicals alternativas adecuadas.
- Core Web Vitals de campo: al cierre de la exportación, escritorio y móvil muestran 136 URLs buenas y cero URLs malas o que necesitan mejora. Móvil tuvo 14 URLs con LCP que necesitaba mejora en los primeros días del gráfico; luego el conteo pasó a cero.

Los CSV de Consultas y Páginas estaban limitados a 1.000 filas. Los informes de cobertura entregados muestran conteos agregados, no las listas de URLs afectadas. Core Web Vitals informa grupos/URLs con datos de campo suficientes, no todas las páginas del sitio.

## Cambios aplicados

1. **Portada:** se añadió un H1 estable que describe la distribución mayorista y se cambió el título variable de las campañas del slider a H2. La intención SEO principal ya no depende del banner activo.
2. **Categorías:** el H1 dejó de estar oculto; ahora se muestra una introducción visible para compradores B2B. Títulos, descripción y datos `CollectionPage` usan el nombre de categoría disponible. Las combinaciones de filtros se marcan `noindex,follow`; las páginas de categoría limpias mantienen su canonical.
3. **Catálogo con filtro de categoría:** el canonical apunta a `/categorias/{slug}` en vez de `/products?category={slug}`. Se resuelve nombre y slug canónicos desde los datos de categorías. Búsquedas, paginación y filtros adicionales se excluyen de indexación.
4. **Sitemap:** se eliminaron fechas `lastModified` estáticas antiguas en páginas informativas. Productos y categorías continúan usando `updatedAt` de la base de datos.
5. **Centro de ayuda:** título y descripción ahora reflejan registro B2B, precios/stock, cotizaciones, pedidos, facturas y despacho, temas presentes en el contenido de la página.
6. **Pruebas:** Vitest tenía alias `@/` sin resolver. Se configuró el alias explícitamente para poder ejecutar la suite.

No se publicaron precios B2B ni se modificaron reglas de acceso, compra o stock.

## Próximas acciones recomendadas

### Prioridad 1 — URL del sitemap y errores de rastreo

- Exportar desde Search Console las URLs de las 760 páginas descubiertas sin indexar dentro del sitemap, las 21 páginas 5xx y las 87 páginas `noindex`.
- Revisar y retirar del sitemap páginas que redirigen, responden 404/5xx o llevan `noindex`; corregir la respuesta si se trata de un producto/categoría vigente.
- Exportar las 2.376 URLs 404 fuera del sitemap y clasificarlas antes de redirigir: producto temporalmente agotado, discontinuado con reemplazo, antigua URL WordPress equivalente o ruta sin valor.
- No redirigir masivamente los 404 a la portada. Usar 301 solo cuando haya una página de destino equivalente; mantener 404/410 para contenido retirado sin reemplazo.

### Prioridad 2 — Recuperar clics orgánicos

- En Search Console, abrir las páginas de papel lustre, acoclip y categorías de oficina/outlet/pack promocional y revisar consultas, dispositivo y apariencia de búsqueda.
- Mejorar contenido de categoría y enlaces internos donde la búsqueda sea amplia; mantener la ficha de producto enfocada en el artículo, atributos y empaque reales.
- Revisar el título y snippet móvil. Comparar CTR por consulta y URL antes/después de publicar.
- Mantener el acceso protegido para precios y stock; la página pública debe explicar el registro y mostrar información de producto suficiente para evaluar si es relevante.

### Prioridad 3 — Validación y medición

- Tras desplegar, inspeccionar en Search Console portada, una categoría limpia, una categoría con filtros, una ficha de producto y sitemap/robots.
- Confirmar en Inspección de URL el canonical, indexabilidad y renderizado para las rutas afectadas.
- Medir Core Web Vitals después del siguiente ciclo de datos de campo. Si vuelve LCP móvil, probar en PageSpeed Insights la portada, una categoría y una ficha para encontrar el recurso principal lento.
- Medir el registro de empresa como conversión en Analytics y revisar la calidad de las visitas orgánicas, no solo clics.

## Verificación del código

- `npx tsc --noEmit`: aprobado.
- `npm test`: 103 pruebas aprobadas; 16 fallidas en 13 suites no relacionadas con SEO (mocks incompletos, expectativas de reglas comerciales/API y cuatro imports relativos rotos). No se modificaron esos módulos.
- ESLint no pudo ejecutarse: el proyecto no tiene `eslint.config.js`, requerido por la versión ESLint 9 instalada.
- No se ejecutó el build de producción porque el script `build` primero ejecuta `prisma migrate deploy`, que altera la base de datos. El build de producción debe validarse en el flujo de Vercel/deploy con su base de datos configurada.

## Límites de esta auditoría

Search Console no garantiza posiciones por aplicar estos cambios. Los datos suministrados no permiten identificar URL por URL las 404, 5xx, páginas `noindex` ni las consultas asociadas a cada landing. Tampoco permiten atribuir directamente la variación de CTR a una causa única. Esos diagnósticos requieren las exportaciones de URLs y el seguimiento posterior al despliegue.
