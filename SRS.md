# SRS — artigas

## 1. Propósito

Pieza de estudio para presentar a la Intendencia de Artigas un rediseño
completo de artigas.gub.uy: identidad propia, mobile-first, contenido real.

## 2. Alcance

- Sitio estático completo (20 páginas generadas): home, trámites (índice + 8
  internas), pagos, gobierno abierto (hub, decretos, licitaciones, rendición),
  transparencia, turismo, noticias, contacto y 404.
- Identidad "amatista / paso fronterizo" aprobada por el diseñador (mockup v4).
- Datos reales del WordPress actual (decretos, licitaciones, noticias, turismo)
  como muestra estática en `src/data/`.

## 3. Requisitos funcionales

1. Buscador client-side en `/tramites/` y `/gobierno-abierto/decretos/`.
2. Cada decreto/licitación/noticia enlaza al documento original en
   artigas.gub.uy.
3. 404 propio con salidas útiles.
4. Navegación por secciones con estado activo.

## 4. No funcionales

- Mobile-first; verificado en 390×844 y desktop.
- Cero dependencias de Google (fuentes self-hosted vía Fontsource).
- Costo cero: Cloudflare Pages + GitHub público.
- Accesibilidad básica: contraste tinta/amatista, foco visible en campos.

## 5. Fuera de alcance (por ahora)

- Backend de pagos y formularios (UI solamente).
- Migración del archivo completo de normas.
- CMS.
