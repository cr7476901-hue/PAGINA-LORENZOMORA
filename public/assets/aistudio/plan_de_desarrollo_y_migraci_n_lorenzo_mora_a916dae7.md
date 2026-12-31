# Plan de Desarrollo y Migración — Lorenzo Mora

> **Objetivo:** Transformar `lorenzomora.com.ar` de un catálogo de carpintería artesanal en un sitio con estética de **estudio de diseño de objetos para mascotas**, mejorando al mismo tiempo el rendimiento, la mantenibilidad del código y la consistencia de datos/SEO.

---

## 1. Diagnóstico Actual y Correcciones Prioritarias

Antes de rediseñar, se deben resolver las inconsistencias detectadas en la versión actual:

- [ ] **Corrección de texto en catálogo:** Revisar y corregir la frase *"libre de compost"* en la ficha de **Colchón Desmontable** (tanto en el HTML estático como en los datos de React).
- [ ] **Unificación de Instagram:** Estandarizar el usuario en todo el código (JSON-LD, HTML estático y variable `Vn` en JS) a `@Lorenzomora1` (`https://instagram.com/Lorenzomora1`) o al usuario oficial definitivo.
- [ ] **Atributos `alt` en React:** Igualar los textos alternativos descriptivos que hoy están en el HTML estático (ej. *"Cucha estilo nórdico - Casitas de machimbre de pino - Lorenzo Mora, Córdoba"*) dentro del renderizado de las tarjetas en React.
- [ ] **Limpieza de CSS y `:root`:** Unificar los bloques `:root` duplicados (por ejemplo `--accent` y `--bg`) y eliminar las reglas `!important` que pisan Tailwind.
- [ ] **Datos estructurados (JSON-LD):** Mantener el marcado de `LocalBusiness`, `Store`, `WebSite` y `Product`. Verificar el caso de **Colchón Desmontable** (omitido del Schema por no tener precio fijo, válido para evitar advertencias en Google Search Console, o definir un precio base).

---

## 2. Dirección de Arte y Sistema Visual (Estética de Estudio)

### Paleta de Color (Regla 70 / 20 / 10)
- **70% Fondo abierto:** Crema / crudo cálido (`#f5f3ed`) sin cajas blancas pesadas.
- **20% Fotografía protagonista:** Imágenes limpias, con luz natural lateral y tonos cálidos.
- **10% Acentos y acciones:** Verde bosque (`#46583f`) y líneas divisorias sutiles (`1px solid rgba(40, 40, 35, 0.12)`).

### Tipografía Editorial
- **Títulos y nombres de producto (Serif):** *Instrument Serif*, *Cormorant Garamond* o *Fraunces*.
- **Cuerpo, precios, medidas y UI (Sans geométrica):** *Inter*, *DM Sans* o *Plus Jakarta Sans*.
- **Números:** Uso de `font-variant-numeric: tabular-nums` en precios y dimensiones para una alineación precisa.

### Lenguaje de Componentes
- Esquinas levemente rectas (`0px` a `4px`) en lugar de bordes muy redondeados.
- Micro-etiquetas en mayúsculas con `letter-spacing` abierto (ej: `MADERA DE PINO · A MEDIDA`) ubicadas *fuera* de la foto para dejar la imagen limpia.
- Transiciones lentas y sutiles respetando `prefers-reduced-motion` (ej: `scale(1.03)` en `600ms` al hacer hover en fotografías).

---

## 3. Arquitectura de Secciones y Experiencia de Catálogo

1. **Hero a pantalla completa:**
   - Una fotografía arquitectónica principal de una cucha en un interior.
   - Título editorial breve y un único CTA principal (*Ver colección*).
2. **Manifiesto de marca (2 líneas):**
   - Propuesta de valor en Córdoba: carpintería en machimbre de pino, ensamblado a mano y diseño pensado para integrarse con la casa.
3. **Catálogo editorial (Lookbook):**
   - Filtros minimalistas en línea (*Todas · Nórdicas · Con deck · Accesorios*).
   - Productos apoyados directamente sobre el fondo `#f5f3ed` (sin tarjetas encerradas en bordes o sombras).
   - Grilla asimétrica en escritorio: 2 columnas para piezas destacadas y 3 columnas para el resto, con `gap` generoso.
   - Proporción unificada de imagen (`4:5` o `1:1` consistente entre HTML estático y escritorio).
   - **Selector *Natural / Con pintura*:** Evolucionar el switch actual a dos muestras visuales de acabado (veta de pino natural vs. pintura) con transición suave (`opacity` crossfade).
4. **Vista de detalle de producto (Modal o página):**
   - Layout dividido: fotografía grande/galería a la izquierda y ficha técnica a la derecha.
   - Tabla minimalista de medidas (solo líneas horizontales).
   - Selector de acabado y botón de WhatsApp en verde bosque que pre-arma el mensaje con modelo y medida elegida.
5. **Guía de tamaños visual:**
   - Reemplazar bloques largos de texto por un esquema limpio de referencia (chico, mediano, grande) con dimensiones sugeridas.
6. **Footer sereno:**
   - Datos de taller en Córdoba, WhatsApp directo, Instagram unificado (`@Lorenzomora1`) y cierre tipográfico con el nombre del estudio en grande.

---

## 4. Plan de Migración Técnica (Separación y Rendimiento)

Actualmente el proyecto tiene Tailwind, React, ReactDOM y la lógica embebidos en `index.html`. La migración busca mejorar la velocidad de carga (especialmente en móviles) y facilitar el mantenimiento.

### Fase 1: Estructura de Archivos y Assets
- [ ] Separar el código en archivos externos cacheables (estructura moderna con Vite + React o CSS/JS modulares).
- [ ] Convertir imágenes `.jpg` y `.png` a formato `.webp` con tamaños optimizados y `aspect-ratio` consistente.
- [ ] Mantener el `preload` de la imagen principal del hero.

### Fase 2: Consolidación de Estilos
- [ ] Crear un único archivo de variables (`:root`) con paleta, tipografías y espaciados.
- [ ] Reescribir estilos de tarjetas, grilla y modales eliminando `!important` y reglas duplicadas.
- [ ] Cargar las tipografías elegidas desde fuentes optimizadas (`font-display: swap`).

### Fase 3: Migración de Datos y SEO
- [ ] Centralizar los productos en un archivo de datos único (`products.js` / `products.json`) que alimente tanto las tarjetas como las vistas de detalle y los textos `alt`.
- [ ] Conservar intactas las etiquetas SEO (`title`, `description`, `canonical`, `og:*`, `twitter:card`) y `lang="es-AR"`.
- [ ] Mantener el contenido inicial semántico (SSG / pre-renderizado o HTML base) para no perder indexación.

### Fase 4: Pruebas y Despliegue
- [ ] Verificar visualización en móvil y escritorio (revisar que no haya recortes de fotos en la grilla).
- [ ] Probar el selector *Natural / Con pintura* y los enlaces armados a WhatsApp.
- [ ] Validar el Schema JSON-LD con la herramienta de resultados enriquecidos de Google.
- [ ] Medir rendimiento con Lighthouse (Performance, Accessibility, Best Practices y SEO).