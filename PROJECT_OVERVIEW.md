# buhoUI — Análisis técnico del proyecto

> Documento de referencia rápida para entender el proyecto sin necesidad de re-explorar el código en cada sesión.

---

## 1. Resumen ejecutivo

**buhoUI** es un panel administrativo SPA (Single Page Application) en español para **gestión farmacéutica de quejas y sugerencias** (farmacovigilancia). Permite registrar, clasificar, dar seguimiento y analizar quejas sobre medicamentos defectuosos y sugerencias de mejora reportadas por médicos, pacientes y aliados de distribución.

- **Tipo**: Aplicación 100% web (no Electron/Tauri).
- **Estado**: Demo funcional con datos mock (30 quejas, 25 sugerencias). Sin backend real conectado, pero la capa API está preparada para reemplazar los mocks.
- **Idioma**: Español (locale `es_ES` de Ant Design).
- **Empresa objetivo**: Farmacéutica hispanohablante (referencias a `admin@bioh.mx`, paleta `bioh-*`).

---

## 2. Stack tecnológico

| Tecnología | Versión | Rol |
|---|---|---|
| React | 19.2.5 | UI framework |
| TypeScript | ~6.0.2 | Tipado estático |
| Vite | 8.0.10 | Bundler / dev server |
| React Router | 7.14.2 | Routing SPA |
| Ant Design (antd) | 6.3.7 | Librería de componentes UI |
| @ant-design/icons | 6.2.2 | Iconografía |
| @ant-design/plots | 2.6.8 | Gráficas (pie/dona) |
| Tailwind CSS | 4.2.4 | Utility classes + tokens |
| @tailwindcss/vite | 4.2.4 | Integración Tailwind v4 con Vite |

**Aliases configurados** (`vite.config.ts` + `tsconfig.app.json`):
- `@/*` → `src/*`
- `@api/*` → `src/api/*`
- `@ui/*` → `src/ui/*`

**Scripts** (`package.json`):
- `npm run dev` — servidor de desarrollo en `http://localhost:5173`
- `npm run build` — `tsc -b && vite build`
- `npm run lint` — ESLint flat config
- `npm run preview` — sirve el build

---

## 3. Estructura del proyecto

```
buhoUI/
├── src/
│   ├── main.tsx                  # Entry point: monta React en #root
│   ├── App.tsx                   # Providers: AntD ConfigProvider → Router → Auth → Viewport
│   ├── index.css                 # Tokens CSS (variables bioh-*) + tipografía
│   │
│   ├── api/                      # Capa de datos (intercambiable con backend real)
│   │   ├── types.ts              # User, Queja, Sugerencia, DashboardStats
│   │   ├── client.ts             # request<T>() + delay() (USE_MOCKS = !VITE_API_URL)
│   │   ├── auth.api.ts           # login, logout, getCurrentUser
│   │   ├── quejas.api.ts         # listQuejas, getQueja
│   │   ├── sugerencias.api.ts    # listSugerencias, getSugerencia
│   │   ├── stats.api.ts          # getDashboardStats
│   │   ├── index.ts              # barrel exports
│   │   └── mocks/                # users, quejas (30), sugerencias (25), stats
│   │
│   ├── routes/
│   │   ├── AppRoutes.tsx         # Definición de rutas
│   │   └── ProtectedRoute.tsx    # Guard de autenticación
│   │
│   └── ui/
│       ├── theme/antdTheme.ts    # Tokens de Ant Design
│       ├── context/
│       │   ├── AuthContext.tsx   # user, login, logout, loading
│       │   └── ViewportContext.tsx # device detection + sidebar state
│       ├── hooks/
│       │   ├── useAuth.ts
│       │   ├── useViewport.ts
│       │   ├── useQuejas.ts
│       │   ├── useSugerencias.ts
│       │   └── useStats.ts
│       ├── layouts/AppLayout.tsx # Navbar + Sidebar + <Outlet/>
│       ├── components/
│       │   ├── Navbar.tsx
│       │   ├── Sidebar.tsx
│       │   ├── PageHeader.tsx
│       │   ├── ViewportSwitcher.tsx
│       │   ├── KpiCard.tsx
│       │   ├── ChartCard.tsx
│       │   ├── StatusBadge.tsx
│       │   ├── ProcedeBadge.tsx
│       │   ├── QuejaCard.tsx
│       │   └── SugerenciaCard.tsx
│       └── pages/
│           ├── LoginPage.tsx
│           ├── DashboardPage.tsx
│           ├── QuejasPage.tsx
│           └── SugerenciasPage.tsx
│
├── public/                       # favicon.svg, icons.svg
├── package.json
├── vite.config.ts
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
├── eslint.config.js
└── README.md
```

---

## 4. Routing

**`src/routes/AppRoutes.tsx`** define la jerarquía:

```
/                    → Redirect a /dashboard
/login               → LoginPage (pública; cualquier credencial autentica en modo demo)
[ProtectedRoute]
  └─ [AppLayout]
     ├─ /dashboard   → DashboardPage  (índice)
     ├─ /quejas      → QuejasPage
     └─ /sugerencias → SugerenciasPage
*                    → Redirect a /dashboard
```

`ProtectedRoute` (`src/routes/ProtectedRoute.tsx`) lee `user` desde `AuthContext`; si no hay sesión redirige a `/login`. Mientras `loading` está activo muestra un estado de carga.

---

## 5. Layout y responsive

**`src/ui/layouts/AppLayout.tsx`** estructura visual:

```
┌──────────────────────────────────────┐
│  NAVBAR (sticky, h=64px)             │
│  [toggle] [logo buhoUI] [avatar/logout]
├──────────────┬───────────────────────┤
│ SIDEBAR      │ MAIN (PageHeader +    │
│ 240px / 72px │       <Outlet/>)      │
│ o Drawer     │                       │
└──────────────┴───────────────────────┘
```

**Breakpoints** (`detectDevice()` en `src/ui/context/ViewportContext.tsx`):
- `< 768px` → **mobile**: sidebar como Drawer (deslizable)
- `768–1023px` → **tablet**: sidebar colapsado a 72px (solo iconos)
- `≥ 1024px` → **desktop**: sidebar expandido a 240px

**`ViewportSwitcher`** permite forzar manualmente el dispositivo (`Auto/PC/Tablet/Móvil`) — útil para demos sin redimensionar la ventana.

---

## 6. Dominio funcional

### Roles de usuario (`src/api/types.ts`)

```ts
type Role =
  | 'Responsable Sanitario'
  | 'Coordinador de Farmacovigilancia'
  | 'Analista de Quejas'
  | 'Director de Calidad'
  | 'Especialista en Atención al Cliente'
```

### Modelos principales

**Queja**: `{ id, nombreMedico, fechaIngreso, estatus, dictamen, formaFarmaceutica, motivo, documentoUrl? }`
- `EstatusQueja`: `PENDIENTE | EN_PROCESO | RESUELTO`
- `Dictamen`: `PROCEDE | NO_PROCEDE`
- `FormaFarmaceutica`: `Cápsulas | Comprimidos | Cremas | Gotas sublinguales | Tabletas sublinguales | Jarabe`

**Sugerencia**: `{ id, nombre, fechaIngreso, sugerencia, categoria, documentoUrl? }`
- `CategoriaSugerencia`: `Servicio | Producto | Atención | Empaque | Distribución`

**DashboardStats**: `{ totalQuejas, tiempoPromedioResolucionHoras, porcentajeProcede, resueltasMes, dictamen[], formaFarmaceutica[], motivo[], devoluciones[] }`

### Páginas / módulos

| Página | Ruta | Contenido |
|---|---|---|
| **LoginPage** | `/login` | Email + password (demo: cualquier credencial autentica) |
| **DashboardPage** | `/dashboard` | 4 KPIs (`KpiCard`) + 4 gráficas dona (`ChartCard`) |
| **QuejasPage** | `/quejas` | Tabla AntD (desktop) o `QuejaCard` expandible (mobile); búsqueda por médico, filtros por estatus/dictamen, descarga PDF |
| **SugerenciasPage** | `/sugerencias` | Tabla AntD o `SugerenciaCard`; búsqueda por nombre/contenido, filtro por categoría, descarga PDF |

### KPIs del dashboard

1. **Total de quejas** acumuladas
2. **Tiempo promedio de resolución** (formato `Xh Ym` vía `formatHoras` en `DashboardPage.tsx`)
3. **% Procede**
4. **Resueltas este mes**

### Gráficas dona (Pie charts)

1. Distribución de **dictamen** (Procede vs No Procede)
2. **Forma farmacéutica** afectada
3. **Motivo de la queja**
4. **Devoluciones** asociadas

---

## 7. Estado global y data fetching

**Sin Redux/Zustand** — solo Context API.

**Providers anidados** en `src/App.tsx`:

```
ConfigProvider (AntD, locale es_ES)
  └─ BrowserRouter
      └─ AuthProvider          (user, login, logout, loading)
          └─ ViewportProvider  (effectiveDevice, sidebarOpen, toggleSidebar)
              └─ AppRoutes
```

**Patrón de hooks de datos** (`useQuejas`, `useSugerencias`, `useStats`):
- `useState` para `data`, `loading`, `error`
- `useEffect` con bandera `cancelled` para evitar `setState` tras unmount
- Llaman a la capa `src/api/*.api.ts`, que devuelve mocks con latencia simulada de 280 ms (`delay()` en `client.ts`)

**Persistencia de sesión**: `localStorage` (mock) en `AuthContext`.

**Cliente HTTP** (`src/api/client.ts`):
- `USE_MOCKS = !import.meta.env.VITE_API_URL` — si se define `VITE_API_URL`, los mocks se desactivan automáticamente y `request<T>()` hará `fetch` real.

---

## 8. Estilos y theming

- **Tailwind v4** + tokens CSS personalizados en `src/index.css`.
- **Paleta `bioh-*`** (CSS variables con variantes `-10`, `-30`, `-50`, `-70`, `-90`):
  - `bioh-blue` `#0071B3` — primario, dictamen "procede"
  - `bioh-green` `#05B89B` — éxito, sugerencias
  - `bioh-orange` `#F26424` — alerta, "no procede"
  - `bioh-black` `#231F20` — texto y escala de grises
- **Tipografía** (Google Fonts):
  - Montserrat — titulares
  - Open Sans — cuerpo
- **Tema AntD**: configurado en `src/ui/theme/antdTheme.ts` (sincroniza colores AntD con la paleta `bioh-*`).
- **Dark mode**: NO implementado. La app es light-only. Para añadirlo se introduciría un `ThemeContext` dedicado o se extendería `ViewportContext`.

---

## 9. Componentes reutilizables clave

| Componente | Props principales | Uso |
|---|---|---|
| `KpiCard` | `label, value, hint, icon, accent` (`blue`/`green`/`orange`) | KPIs del dashboard |
| `ChartCard` | `title, subtitle, data[], palette[]` | Gráficos pie con `@ant-design/plots` |
| `StatusBadge` | `status: EstatusQueja` | Badge coloreado por estado de queja |
| `ProcedeBadge` | `value: Dictamen` | Verde/naranja según dictamen |
| `QuejaCard` | `queja: Queja` | Tarjeta expandible Gmail-style (vista móvil) |
| `SugerenciaCard` | `sugerencia: Sugerencia` | Tarjeta expandible (vista móvil) |
| `PageHeader` | `title, subtitle, extra` | Header sticky con slot de acciones |
| `ViewportSwitcher` | — | Forzar dispositivo `Auto/PC/Tablet/Móvil` |

---

## 10. Observaciones / oportunidades

1. **Backend real**: la capa `src/api/*` está lista. Basta con definir `VITE_API_URL` para que `USE_MOCKS` pase a `false` y `request<T>()` haga `fetch` real (`src/api/client.ts`).
2. **i18n**: actualmente monolingüe (`es_ES`). Para multi-idioma habría que añadir `react-i18next` u otra solución y extraer strings.
3. **Dark mode**: no implementado; la paleta está pensada para light-only.
4. **Tests**: no existe configuración de testing aún (sugeridos: Vitest + Testing Library + Playwright para e2e).
5. **Documentación**: el `README.md` actual es didáctico/de reconstrucción. Este `PROJECT_OVERVIEW.md` lo complementa como referencia técnica rápida.

---

*Última actualización: 2026-05-05*
