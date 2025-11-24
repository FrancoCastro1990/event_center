# Event Center

> Plataforma moderna de gestión de eventos construida con React 19, TypeScript y Screaming Architecture

## Características

- **Dashboard Interactivo**: Visualización de estadísticas en tiempo real con métricas clave
- **Explorador de Eventos**: Navegación intuitiva con filtros por categoría y búsqueda avanzada
- **Detalles Completos**: Vista detallada de eventos con GraphQL para consultas optimizadas
- **Diseño Responsivo**: Interfaz adaptable a móviles, tablets y escritorio (mobile-first)
- **APIs Mock**: Mock Service Worker (MSW) para desarrollo sin backend
- **Arquitectura Limpia**: Screaming Architecture con separación de responsabilidades

## Stack Tecnológico

### Core
- **React 19.2.0** - Framework UI con últimas características
- **TypeScript 5.9.3** - Tipado estático con strict mode
- **Vite 7.2.4** - Build tool ultra-rápido con SWC
- **React Router 7.9.6** - Enrutamiento declarativo

### Estilos
- **Tailwind CSS v4.1.17** - Framework CSS utility-first
- **IBM Plex Sans Variable** - Fuente tipográfica moderna
- **Lucide React** - Iconos SVG optimizados

### Estado y Datos
- **TanStack Query v5.90.10** - Gestión de estado servidor (REST)
- **Apollo Client v4.0.9** - Cliente GraphQL con cache
- **MSW v2.12.3** - Mock Service Worker para APIs

## Requisitos Previos

- Node.js 18+ (recomendado: Node.js 25)
- npm 9+ o pnpm 8+

## Instalación

```bash
# Clonar el repositorio
git clone https://github.com/FrancoCastro1990/event_center.git

# Navegar al directorio
cd event_center

# Instalar dependencias
npm install
```

## Uso

### Modo Desarrollo

```bash
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

### Build de Producción

```bash
npm run build
```

Los archivos optimizados se generan en la carpeta `/dist`.

### Preview de Build

```bash
npm run preview
```

### Linter

```bash
npm run lint
```

## Scripts Disponibles

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Inicia servidor de desarrollo con HMR y MSW |
| `npm run build` | Compila TypeScript y genera build de producción |
| `npm run preview` | Previsualiza el build de producción localmente |
| `npm run lint` | Ejecuta ESLint para análisis de código |

## Estructura del Proyecto

```
event_center/
├── public/                    # Archivos estáticos
│   └── mockServiceWorker.js  # MSW worker para interceptar requests
├── src/
│   ├── features/             # Features organizadas por dominio
│   │   ├── dashboard/        # Dashboard con estadísticas (REST)
│   │   ├── events-explorer/  # Explorador de eventos (REST + GraphQL)
│   │   └── shared/           # Componentes compartidos (Layout)
│   ├── lib/                  # Utilidades compartidas
│   │   ├── queryClient.ts    # Configuración React Query
│   │   └── apolloClient.ts   # Configuración Apollo Client
│   ├── mocks/                # Configuración MSW
│   │   ├── handlers/         # Handlers REST y GraphQL
│   │   └── browser.ts        # Worker setup
│   ├── main.tsx             # Entry point de la aplicación
│   └── index.css            # Tema Tailwind v4 personalizado
└── package.json             # Dependencias y scripts
```

## Arquitectura

Este proyecto implementa **Screaming Architecture**, donde la estructura de carpetas refleja el dominio de negocio (dashboard, eventos) en lugar de capas técnicas.

### Principios Clave

1. **Feature-First Organization**: Código organizado por funcionalidades de negocio
2. **Dependency Injection**: Servicios instanciados fuera de componentes
3. **Separation of Concerns**: `types/services/queries/hooks/components/pages`
4. **Public API Pattern**: Cada feature expone una interfaz limpia vía `index.ts`
5. **React Query Pattern**: Keys → Options → Hooks → Components

### Arquitectura Híbrida REST + GraphQL

- **REST (React Query)**: Para listados y datos resumidos (`/api/events`)
- **GraphQL (Apollo Client)**: Para detalles completos con selección de campos (`/graphql`)

Ejemplo:
- Listado de eventos: REST con campos básicos (rápido, eficiente)
- Detalle de evento: GraphQL con 15+ campos (flexible, optimizado)

## APIs Mock con MSW

El proyecto usa Mock Service Worker para simular APIs en desarrollo:

### REST Endpoints
- `GET /api/dashboard` - Estadísticas y actividades recientes
- `GET /api/events` - Listado de eventos (EventSummary[])

### GraphQL Endpoint
- `POST /graphql` - Query: `GetEventById(id: String!)` - Detalle completo de evento

Los handlers se encuentran en `/src/mocks/handlers/` y se activan automáticamente en modo desarrollo.

## Rutas

| Ruta | Componente | Descripción |
|------|-----------|-------------|
| `/` | Home | Página de bienvenida |
| `/dashboard` | Dashboard | Panel de estadísticas y actividades |
| `/events` | EventsExplorer | Listado de eventos con filtros y búsqueda |
| `/events/:id` | EventDetail | Vista detallada de un evento específico |

## Desarrollo

### TypeScript

El proyecto usa TypeScript en **modo estricto**:
- `strict: true`
- `noUnusedLocals: true`
- `noUnusedParameters: true`

Nunca uses `any`. Usa `unknown` con type guards si el tipo es desconocido.

## Deploy

El proyecto está configurado para deploy en GitHub Pages:

```bash
npm run build
# Deploy manual o automático vía GitHub Actions
```

**URL del proyecto**: [https://github.com/FrancoCastro1990/event_center](https://github.com/FrancoCastro1990/event_center)

## Licencia

Este proyecto fue desarrollado como parte de un proyecto académico.

## Autor

**Franco Castro**
GitHub: [@FrancoCastro1990](https://github.com/FrancoCastro1990)

---
