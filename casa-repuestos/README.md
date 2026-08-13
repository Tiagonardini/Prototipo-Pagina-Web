# 🔧 RepuestosYA — Landing Page Institucional

> Página web institucional de una sola pantalla (Single Page) para una casa de repuestos automotores.  
> Stack: **React 18 + Vite 5 + TypeScript + Bootstrap 5 + SASS**

---

## 📋 Tabla de Contenidos

- [Vista previa](#-vista-previa)
- [Stack tecnológico](#-stack-tecnológico)
- [Estructura del proyecto](#-estructura-del-proyecto)
- [Instalación y uso](#-instalación-y-uso)
- [Personalización](#-personalización)
- [Secciones de la página](#-secciones-de-la-página)

---

## 👀 Vista Previa

La landing incluye las siguientes secciones con scroll suave:

| # | Sección | ID |
|---|---------|-----|
| 1 | Hero — Banner principal con CTAs | `#inicio` |
| 2 | Nosotros — Historia y equipo | `#nosotros` |
| 3 | Especialidades — Rubros y marcas | `#especialidades` |
| 4 | Canales de Venta — MELI, Instagram, Facebook | `#canales` |
| 5 | Contacto — Horarios, mapa y WhatsApp | `#contacto` |

---

## 🛠 Stack Tecnológico

| Tecnología | Versión | Uso |
|------------|---------|-----|
| React | 18.x | UI y componentes |
| Vite | 5.x | Bundler y dev server |
| TypeScript | 5.x | Tipado estático |
| Bootstrap | 5.3 | Grid y componentes UI |
| SASS | 1.77 | Variables y overrides de Bootstrap |
| Bootstrap Icons | 1.11 | Iconografía |
| Google Fonts | — | Tipografía: Outfit |

---

## 📁 Estructura del Proyecto

```
casa-repuestos/
├── public/
│   └── vite.svg                    # Favicon personalizado
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx           # Navbar sticky, responsive, sección activa
│   │   │   ├── Footer.tsx           # Footer con redes, links y copyright
│   │   │   └── WhatsappFloat.tsx    # Botón flotante WhatsApp (siempre visible)
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx      # Banner principal con stats y CTAs
│   │   │   ├── AboutSection.tsx     # Historia institucional y tarjetas del equipo
│   │   │   ├── SpecialtySection.tsx # Rubros, especialidades y ticker de marcas
│   │   │   ├── ChannelsSection.tsx  # Canales de venta: MELI, Instagram, Facebook
│   │   │   └── ContactSection.tsx   # Horarios, dirección, mapa y WhatsApp
│   │   └── ui/
│   │       ├── SectionTitle.tsx     # Título reutilizable con eyebrow y acento
│   │       └── ContactCard.tsx      # Tarjeta de contacto reutilizable con ícono
│   ├── config/
│   │   └── constants.ts            # ⚙️ Datos del negocio (editar aquí)
│   ├── styles/
│   │   ├── _variables.scss          # Overrides de variables de Bootstrap
│   │   ├── custom-bootstrap.scss    # Entry point SASS (importa Bootstrap)
│   │   └── globals.css              # Smooth scroll, animaciones y estilos custom
│   ├── types/
│   │   └── site.ts                 # Interfaces y tipos TypeScript
│   ├── utils/
│   │   └── whatsapp.ts             # Helper para generar links de WhatsApp
│   ├── App.tsx                      # Componente raíz
│   └── main.tsx                     # Punto de entrada React
```

---

## ⚡ Instalación y Uso

### Requisitos previos

- [Node.js](https://nodejs.org) v18 o superior
- npm v9 o superior

### Comandos

```bash
# 1. Entrar al directorio del proyecto
cd casa-repuestos

# 2. Instalar dependencias
npm install

# 3. Levantar servidor de desarrollo
npm run dev
# → http://localhost:5173

# 4. Build para producción
npm run build

# 5. Vista previa del build
npm run preview
```

---

## ⚙️ Personalización

Todos los datos del negocio están centralizados en un único archivo:

### [`src/config/constants.ts`](./src/config/constants.ts)

```ts
// Nombre y año de fundación
export const BUSINESS_NAME = 'RepuestosYA';
export const FOUNDED_YEAR = 2004;

// Dirección
export const BUSINESS_ADDRESS = 'Av. San Martín 1234, Villa del Parque';

// Google Maps — reemplazar con la URL real del iframe
export const GOOGLE_MAPS_EMBED_URL = 'https://www.google.com/maps/embed?...';

// Redes sociales y canales
export const SOCIAL_LINKS = [ /* Instagram, Facebook, MELI */ ];
export const SALE_CHANNELS = [ /* MELI, Instagram, Facebook */ ];

// Equipo de trabajo
export const TEAM_MEMBERS = [ /* Nombre, rol, iniciales */ ];
```

### [`src/utils/whatsapp.ts`](./src/utils/whatsapp.ts)

```ts
// Reemplazar con el número real (código país + área + número, sin +)
const WHATSAPP_NUMBER = '5491112345678';
```

### Cómo obtener el iframe de Google Maps

1. Ir a [Google Maps](https://maps.google.com) y buscar el negocio
2. Clic en **Compartir → Insertar un mapa**
3. Copiar la URL del atributo `src` del `<iframe>`
4. Pegarlo en `GOOGLE_MAPS_EMBED_URL` dentro de `constants.ts`

### Paleta de colores — [`src/styles/_variables.scss`](./src/styles/_variables.scss)

| Variable SASS | Valor por defecto | Uso |
|---------------|-------------------|-----|
| `$primary` | `#FFC107` | Amarillo — acentos, CTAs, íconos |
| `$dark` | `#1A1A1A` | Negro — navbar, hero, fondos oscuros |
| `$secondary` | `#6C757D` | Gris — texto secundario |
| `$light` | `#F8F9FA` | Gris claro — fondos de secciones |

---

## 📄 Secciones de la Página

### 🦸 Hero (`#inicio`)
Banner a pantalla completa con fondo oscuro, titular animado, grilla de especialidades visuales, estadísticas del negocio y dos botones de llamado a la acción (WhatsApp y mapa).

### 🏢 Nosotros (`#nosotros`)
Texto institucional con historia del local, 4 métricas clave en cards (años, clientes, stock, calificación) y tarjetas individuales de cada integrante del equipo.

### 🔩 Especialidades (`#especialidades`)
Grid de 6 tarjetas de rubros (distribución, frenos, mangueras, filtros, eléctrico, suspensión) sobre fondo oscuro, más un ticker horizontal animado con las marcas que se trabajan.

### 🛍️ Canales de Venta (`#canales`)
Tres tarjetas con gradientes de color para los canales oficiales: **Mercado Libre**, **Instagram** y **Facebook**. Cada tarjeta incluye descripción y enlace directo.

### 📍 Contacto (`#contacto`)
Panel tipo dashboard con tarjetas de horarios de atención (mañana y tarde), dirección con link a Google Maps y botón de WhatsApp, más el mapa embebido de Google Maps a pantalla completa.

---

## 📱 Responsive

El diseño es 100% adaptable usando el sistema de grilla de Bootstrap 5:

- **Mobile** (`< 768px`): columna única, menú colapsado, hero centrado
- **Tablet** (`768px – 992px`): grillas de 2 columnas
- **Desktop** (`> 992px`): layout completo de 2–3 columnas, hero split

---

## 📝 Notas

- El botón de WhatsApp flotante es visible en **todas** las secciones de la página
- La navbar detecta automáticamente qué sección está visible y la marca como activa
- El ticker de marcas se pausa al hacer hover
- Todos los enlaces externos se abren en pestaña nueva con `rel="noopener noreferrer"`
