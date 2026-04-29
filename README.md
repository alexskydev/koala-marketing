# Koala Marketing (Demo entrevista)

Página web informativa/comercial (empresa ficticia) construida con **Angular + Bootstrap** para una entrevista de desarrollador web junior.

## Requisitos cubiertos

- **Framework front-end**: Angular (standalone).
- **Bootstrap**: layout responsive, componentes UI y utilidades.
- **Multimedia**: imágenes SVG locales en `public/assets/` + video embebido (YouTube).
- **Diversas fuentes**: Google Fonts (`Inter` + `Poppins`) en `src/index.html`.
- **Iconografía**: Bootstrap Icons.

## Ejecutar en local

```bash
npm install
npm start
```

Luego abre `http://localhost:4200/`.

## Estructura (alto nivel)

- `src/app/app.html`: landing completa (productos, servicios, multimedia, planes, contacto).
- `src/styles.scss`: Bootstrap + estilos globales del sitio.
- `public/assets/*`: recursos multimedia (SVG).

## Metodología ágil (propuesta)

### Backlog (historias de usuario)

- **HU1**: Como visitante, quiero ver una propuesta de valor clara y un llamado a la acción para entender qué ofrece la empresa.
  - **Criterios de aceptación**: hero con CTA visible, navegación a secciones.
- **HU2**: Como potencial cliente, quiero revisar productos y servicios para decidir si se ajustan a mi necesidad.
  - **Criterios de aceptación**: sección de productos con tarjetas; sección de servicios con beneficios.
- **HU3**: Como visitante, quiero ver contenido multimedia para confiar más en la marca.
  - **Criterios de aceptación**: al menos 2 imágenes y 1 video embebido funcionando.
- **HU4**: Como cliente, quiero un medio de contacto para solicitar información.
  - **Criterios de aceptación**: sección contacto con datos y formulario (UI).

### Sprint 1 (entregable)

- Maquetación con Bootstrap (navbar, hero, secciones).
- Integración de **fuentes** + **iconografía**.
- Incorporación de **multimedia** (assets + video).
- Estilos globales y pulido visual.

## Scripts útiles

```bash
npm run build
npm test
```
