# UN MES CONTIGO

> Un mes escribiendo nuestra historia.

Experiencia web romántica, minimalista y editorial construida con React, Vite, Tailwind CSS, Framer Motion y Lucide React. Es una única página con introducción cinematográfica, contador del primer mes, álbum privado de recuerdos, sorpresas interactivas y cierre emocional.

Todo es frontend: no hay backend, base de datos ni autenticación. Se puede desplegar como sitio estático.

Esta versión celebra que ya estamos juntos. No incluye la pregunta de si quiere ser mi novia.

## Requisitos

- Node.js 18 o superior
- npm

## Instalación y ejecución

```bash
npm install
npm run dev
```

Abre la URL que muestra Vite (normalmente `http://localhost:5173`).

### Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con recarga en caliente |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve localmente la build de producción |
| `npm run lint` | Ejecuta ESLint |

## Contraseña de demostración

La galería de recuerdos está detrás de una barrera visual:

```text
calabacita
```

Se configura en `src/data/config.js` dentro de `memories.password`. El desbloqueo se recuerda durante la sesión con `sessionStorage` y se puede volver a bloquear desde la propia galería.

> **Importante:** esta contraseña es una barrera visual, no una protección de seguridad real. Las imágenes se sirven como archivos estáticos y cualquiera con la URL directa o acceso al código puede verlas. No se debe usar para información sensible.

## Personalización

### `src/data/config.js`

Centraliza todos los textos y ajustes:

- `person`: nombre y apodo de la persona.
- `meta`: título del documento.
- `nav`: enlaces y etiquetas de navegación.
- `hero`: foto principal, título, frase, botón y textos de la portada.
- `firstMonth`: título, subtítulo, fecha y hora de inicio, etiquetas del contador y frase final.
- `memories`: título, subtítulo, contraseña, textos de la pantalla de acceso y nota final del álbum.
- `surprises`: título, subtítulo y pista de la sección interactiva.
- `closing`: textos, firma y navegación del cierre. Las fotos de fondo se configuran en `src/data/closingMarquee.js`.

#### Fecha del primer mes

`firstMonth.startDate` debe ser una fecha ISO 8601 con zona horaria:

```js
startDate: '2026-11-08T00:00:00-06:00',
```

El valor actual es provisional. Reemplázalo por la fecha y hora reales en que comenzó la relación. El contador se actualiza cada segundo sin recargar la página.

#### Fotografías principales

- `hero.photo`: foto protagonista de la portada. Actualmente usa `public/images/memories/E9040BB4-13CB-441C-988F-5A62306736A0_1_105_c.jpeg`.
- `hero.photoAlt`: texto alternativo de la foto de portada.

### `src/data/memories.js`

Cada recuerdo tiene esta forma:

```js
{
  id: 1,
  src: '/images/memories/mi-recuerdo.jpeg',
  date: 'Un momento nuestro',
  description: 'De esos que quisiera repetir.',
  alt: 'Texto alternativo accesible',
  orientation: 'portrait'
}
```

`date` y `description` son opcionales. Se muestran en las fotografías tipo Polaroid, en la foto destacada y en el lightbox. `orientation` puede ser `portrait`, `landscape` o `square`; se usa para elegir el formato sin recortar la foto. El diseño alterna automáticamente tamaños, Polaroids y una imagen destacada.

Guarda las fotos en `public/images/memories/` y actualiza `src`. Se recomienda JPG/WebP optimizado (por ejemplo, 1600 px de ancho máximo).

### `src/data/closingMarquee.js`

El fondo de la sección final es una marquesina infinita de tres filas. Cada fila recibe un arreglo de fotos:

```js
import { asset } from '../utils/asset';

const photo = (file, orientation = 'portrait') => ({
  src: asset(`/images/memories/${file}`),
  orientation,
});

export const closingMarqueeRows = [
  [photo('foto-1.jpeg'), photo('foto-2.jpeg')],
  [photo('foto-3.jpeg', 'landscape'), photo('foto-4.jpeg')],
  [photo('foto-5.jpeg'), photo('foto-6.jpeg')],
];
```

Las fotos se guardan en `public/images/memories/`. La implementación actual incluye las 13 fotos en cada fila, rotando el orden para que las filas no se vean idénticas. La primera y la tercera fila se mueven de izquierda a derecha; la segunda, de derecha a izquierda. Cada fila ajusta su velocidad y duplica internamente el grupo de fotos para repetir el ciclo sin saltos. La animación se desactiva con `prefers-reduced-motion`.

### `src/data/surprises.js`

Cada sobre tiene esta forma:

```js
{
  id: 'forma-de-ser',
  icon: 'heart',
  title: 'Una cosa que me encanta de ti',
  message: 'Un mensaje breve y personal.'
}
```

Iconos disponibles: `heart`, `coffee`, `compass`, `sparkles`, `star`, `flower`.

## Estructura del proyecto

```text
src/
  components/
    Navbar.jsx
    ScrollProgress.jsx
    SectionDivider.jsx
    PasswordGate.jsx
    PhotoGallery.jsx
    PhotoLightbox.jsx
    ImageMarquee.jsx
    AnimatedSection.jsx
  sections/
    Hero.jsx
    FirstMonth.jsx
    Memories.jsx
    Surprises.jsx
    Closing.jsx
  data/
    config.js
    memories.js
    closingMarquee.js
    surprises.js
  hooks/
    useElapsedTime.js
    useScrollProgress.js
    useActiveSection.js
  utils/
    asset.js
    scroll.js
  App.jsx
  main.jsx
  index.css
public/
  images/
    memories/
```

## Despliegue

```bash
npm run build
```

Sube el contenido de `dist/` a cualquier hosting estático: Netlify, Vercel, Cloudflare Pages, GitHub Pages o un servidor propio. Vite está configurado con `base: './'` para que los recursos funcionen también en subdirectorios.

### GitHub Pages

El proyecto incluye el workflow `.github/workflows/deploy.yml`. Cada push a `main` reconstruye y publica el sitio automáticamente.

- Sitio: https://blairi.github.io/ferci/
- Repositorio: https://github.com/Blairi/ferci

No se necesita configuración especial de rutas: es una sola página.

## Accesibilidad y movimiento

- Etiquetas semánticas, navegación por teclado y foco visible.
- Modales con cierre por `Escape`, clic fuera y botón.
- Flechas izquierda/derecha para navegar recuerdos.
- Sobres interactivos con `aria-expanded` y `aria-controls`.
- `prefers-reduced-motion` respetado en animaciones y transiciones.
- Imágenes con `loading="lazy"` y texto alternativo editable.
- Botones y campos con tamaños táctiles adecuados.

## Créditos de fuentes

Google Fonts: Cormorant Garamond, DM Sans y Caveat.
