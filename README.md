# React Tenant Editor

Editor visual de landing pages para un sistema multi-tenant. Construido con React 19, Vite 6, TypeScript y Tailwind CSS 4.

## ¿Qué es esto?

Este proyecto es el **frontend de administración** de un sistema multi-tenant que permite:

- Visualizar todos los tenants y sus landing pages
- Editar el contenido de cada sección de una landing page visualmente
- Ver una preview en tiempo real de los cambios en un iframe
- Guardar cambios automáticamente via API (auto-save con debounce)
- Cambiar entre vista móvil, tablet y escritorio

## Prerrequisitos

Antes de usar este proyecto, necesitas tener corriendo el servidor Astro del proyecto `astro-multitenant` en el puerto **4321**:

```bash
# En el repo astro-multitenant
npm install && npm run dev
# Astro correrá en http://localhost:4321
```

## Instalación y ejecución

```bash
# Instalar dependencias
npm install

# Correr en modo desarrollo
npm run dev
# Abre http://localhost:5173
```

## Cómo usar el editor

1. **Dashboard** (`/`): Muestra todos los tenants como tarjetas. Haz clic en uno para ver sus páginas.

2. **Páginas del tenant** (`/tenants/:id`): Muestra todas las landing pages de ese tenant. Haz clic en una página para editarla.

3. **Editor de página** (`/tenants/:id/pages/:pageId`): La pantalla principal con 3 paneles:
   - **Panel izquierdo**: Lista de secciones con toggle de visibilidad
   - **Centro**: Preview en iframe del proyecto Astro
   - **Panel inferior**: Editor de la sección seleccionada

4. Haz clic en ✏️ junto a cualquier sección para editarla.
5. Los cambios se guardan automáticamente después de 2 segundos de inactividad.
6. Usa los botones 📱💻🖥️ para cambiar el tamaño del preview.
7. Usa 🔄 para refrescar el iframe manualmente.

## Arquitectura

```
react-tenant-editor (React + Vite, puerto 5173)
    │
    ├── Proxy /api/* → http://localhost:4321
    │
    └── astro-multitenant (Astro SSR, puerto 4321)
            ├── GET  /api/tenants
            ├── GET  /api/pages/:pageId
            ├── PUT  /api/pages/:pageId
            └── PATCH /api/pages/:pageId/sections/:sectionId
```

## Conexión con Astro

El proyecto usa el proxy de Vite para evitar problemas de CORS:

```typescript
// vite.config.ts
proxy: {
  '/api': {
    target: 'http://localhost:4321',
    changeOrigin: true,
  },
}
```

Puedes cambiar la URL base del servidor Astro con la variable de entorno:
```
VITE_ASTRO_URL=http://localhost:4321
```

## Estructura del proyecto

```
src/
├── api/          # Funciones de fetch a la API de Astro
├── components/   # Componentes React
│   ├── common/   # Inputs, toggles, sliders reutilizables
│   ├── editors/  # Editores específicos por tipo de sección
│   ├── layout/   # AppShell, Sidebar, TopBar
│   ├── preview/  # PreviewFrame e iframe
│   └── sections/ # SectionList
├── hooks/        # useTenants, usePage, useAutoSave
├── lib/          # Utilidades (cn, debounce)
├── pages/        # DashboardPage, TenantPagesPage, PageEditorPage
└── types/        # Interfaces TypeScript
```

## UI Layout

```
┌──────────────────────────────────────────────────────────────────────┐
│  TopBar: [← Volver] Tenant > Página    [📱💻🖥️] [🔄] [Guardado ✅]  │
├──────────────┬───────────────────────────────────────────────────────┤
│              │                                                       │
│  SECCIONES   │              PREVIEW (iframe → Astro)                 │
│  ☰ Hero  ✏️  │                                                       │
│  ☰ Svc   ✏️  │   ┌──────────────────────────────┐                   │
│  ☰ Team  ✏️  │   │  Landing page renderizada     │                   │
│  ☰ Foot  ✏️  │   │  en iframe                    │                   │
│              │   └──────────────────────────────┘                   │
├──────────────┴───────────────────────────────────────────────────────┤
│  EDITOR PANEL: campos del editor de la sección seleccionada          │
└──────────────────────────────────────────────────────────────────────┘
```
