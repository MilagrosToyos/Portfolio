# Portfolio · Milagros Toyos 💜

Fullstack Developer y Data & Analytics Engineer en Córdoba, Argentina.

**Míralo acá → [milagrostoyos.github.io/Portfolio](https://milagrostoyos.github.io/Portfolio/)**

- Dos perfiles en un mismo sitio: **Fullstack** y **Data & Analytics**, con un toggle que cambia el "Sobre mí" y las skills. Para compartir un perfil directo: [`?perfil=data`](https://milagrostoyos.github.io/Portfolio/?perfil=data).
- Modo claro (pastel kawaii) y modo oscuro ("noche eléctrica"); respeta la preferencia del dispositivo y recuerda tu elección.
- Responsive (celular, tablet y escritorio) y accesible: navegable con teclado, contraste AA y animaciones que se desactivan si el sistema pide menos movimiento.

## Stack

Vue 3 · TypeScript · Vite · CSS con variables (sin frameworks de UI) · Vitest · ESLint + oxlint · GitHub Actions → GitHub Pages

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
├── data/          # contenido del CV (experiencia, proyectos, skills, textos)
├── components/
│   ├── layout/    # header, footer, botón "volver arriba"
│   ├── sections/  # una por sección de la página
│   └── ui/        # piezas reutilizables (tarjetas sticker, toggles, mascota…)
├── composables/   # tema, perfil activo, detección de scroll
└── assets/styles/ # tokens de diseño (paletas claro/oscuro), base y animaciones
```

Cada push a `main` corre lint, tests y build, y publica el sitio automáticamente.
