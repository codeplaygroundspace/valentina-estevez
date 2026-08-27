# Guía de trabajo

## Principios generales

- Mantener la aplicación en Next.js con TypeScript y priorizar componentes de servidor. Usar componentes de cliente solo cuando una interacción lo requiera.
- Usar pnpm para toda instalación, actualización y ejecución de scripts.
- Antes de incorporar una dependencia, justificarla y comprobar que no cubra una capacidad ya disponible.
- No modificar archivos ajenos al objetivo solicitado ni eliminar contenido sin autorización explícita.

## Frontend y diseño

- Usar Tailwind CSS v4 y construir primero para móvil. Toda composición de varias columnas debe colapsar con claridad en pantallas pequeñas.
- La interfaz debe ser accesible: semántica HTML, contraste suficiente, foco visible, navegación por teclado y textos alternativos útiles.
- Mantener una jerarquía tipográfica sobria, espacios amplios y animaciones breves que respeten `prefers-reduced-motion`.
- Usar exclusivamente `react-icons` para iconos. No añadir ni dibujar iconos SVG manualmente.
- Optimizar imágenes con `next/image`, declarar dimensiones o contenedores estables y marcar como `priority` solamente la imagen principal de la primera vista.

## Backend y datos

- Validar toda entrada externa en el servidor y no exponer secretos al cliente.
- Centralizar integraciones y acceso a datos fuera de los componentes de interfaz.
- Añadir manejo explícito de carga, vacío y error cuando una vista dependa de datos asíncronos.

## Calidad

- Ejecutar `pnpm lint` y `pnpm build` después de cambios significativos.
- Mantener el copy en español salvo que el contenido indique otro idioma.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
