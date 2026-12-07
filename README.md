# Portfolio · Milagros Toyos 💜

Fullstack Developer y Data & Analytics Engineer en Córdoba, Argentina.

**Míralo acá → [milagrostoyos.pages.dev](https://milagrostoyos.pages.dev/)**

- Dos perfiles en un mismo sitio: **Fullstack** y **Data & Analytics**, con un toggle que cambia el "Sobre mí" y las skills. Para compartir un perfil directo: [`?perfil=data`](https://milagrostoyos.pages.dev/?perfil=data).
- En español e inglés: elegís el idioma arriba a la derecha y el sitio lo recuerda. Para compartirlo en inglés: [`?lang=en`](https://milagrostoyos.pages.dev/?lang=en).
- Modo claro (pastel kawaii) y modo oscuro ("noche eléctrica"); respeta la preferencia del dispositivo y recuerda tu elección.
- Responsive (celular, tablet y escritorio) y accesible: navegable con teclado, contraste AA y animaciones que se desactivan si el sistema pide menos movimiento.

## Stack

Vue 3 · TypeScript · Vite · CSS con variables (sin frameworks de UI) · Vitest · ESLint + oxlint · Cloudflare Pages

## Correrlo localmente

Requiere Node 22.18+ o 24.12+.

```bash
npm install
npm run dev        # servidor de desarrollo
npm test           # tests unitarios
npm run build      # chequeo de tipos + build de producción en dist/
npm run preview    # sirve el build localmente
```

## Estructura

```
src/
├── data/          # contenido del CV y textos del sitio, en es/ y en/
├── components/
│   ├── layout/    # header, footer, botón "volver arriba"
│   ├── sections/  # una por sección de la página
│   └── ui/        # piezas reutilizables (tarjetas sticker, toggles, mascota…)
├── composables/   # tema, perfil activo, idioma, detección de scroll
└── assets/styles/ # tokens de diseño (paletas claro/oscuro), base y animaciones
```

Cada push a `main` compila y publica el sitio automáticamente en Cloudflare Pages.
