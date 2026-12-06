# artigas

![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-4-38BDF8?logo=tailwindcss&logoColor=white)
![Pages](https://img.shields.io/badge/Cloudflare-Pages-F38020?logo=cloudflare&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-12-F69220?logo=pnpm&logoColor=white)

Propuesta de rediseño de [artigas.gub.uy](https://artigas.gub.uy) (Intendencia de
Artigas) como pieza de estudio: sitio completo, mobile-first, con identidad
propia "amatista / paso fronterizo".

**Preview:** https://artigas.pages.dev

## Identidad

- **Amatista** plano `#8E6FC8` sobre tinta basalto `#17111F` (Capital Nacional de
  la Amatista). Un solo acento, cero gradientes, cero sombras.
- **Paso fronterizo**: carriles discontinuos UY—PUENTE DE LA CONCORDIA—BR,
  escudo RUTA 30 · KM 0, titulares bilingües, rombos de señal con fechas,
  silueta del puente en el pie.
- Tipografías self-hosted vía Fontsource (sin Google Fonts): Archivo Black,
  Archivo, Space Mono.

## Páginas

| Ruta | Contenido |
| --- | --- |
| `/` | Hero bilingüe, carriles C-01/02/03, últimas noticias, marquee |
| `/tramites/` | Índice con buscador en vivo (8 trámites) |
| `/tramites/[slug]/` | 8 internas: requisitos, costo, horario, dónde |
| `/pagos/` | Consulta de recibo + tributos pagables |
| `/gobierno-abierto/` | Hub con lo último publicado |
| `/gobierno-abierto/decretos/` | Buscador + muestra real (12 de 1.049) |
| `/gobierno-abierto/licitaciones/` | Muestra real (8 de 113) |
| `/gobierno-abierto/rendicion/` | Rendición de cuentas por año |
| `/transparencia/` | Transparencia activa según Ley 18.381 |
| `/turismo/` | Atractivos reales + novedades |
| `/noticias/` | Sala de prensa (muestra real) |
| `/contacto/` | Internos telefónicos + formulario por división |
| `/404.html` | "Este cruce no existe" |

Decretos, licitaciones, noticias y turismo usan datos reales extraídos de la API
de WordPress del sitio actual (`src/data/*.json`); cada tarjeta enlaza al
documento original.

## Desarrollo

```bash
pnpm install
pnpm dev      # local
pnpm build    # genera dist/
```

Deploy: Cloudflare Pages (proyecto `artigas`, rama `main`).

## Roadmap

- [ ] Conectar el repo al proyecto Pages para deploy automático al mergear
- [ ] Trámites: contenido verificado contra cada repartición (hoy es editorial)
- [ ] Buscador de decretos sobre el archivo completo (hoy: muestra de 12)
- [ ] Formularios funcionales (pagos y contacto hoy son UI)
- [ ] Ruta en lucasramos.uy si se publica como caso de estudio
