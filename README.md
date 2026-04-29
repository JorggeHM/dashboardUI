# buhoUI · Guía de reconstrucción

> Manual paso a paso para construir este dashboard a mano. No copies/pegues
> archivos completos: lee, entiende y escribe tú. Cada sección explica el **qué**
> y el **por qué** de cada decisión.

---

## 0. Resumen de lo que vamos a construir

Un panel administrativo en español con:

- **Login** simulado (sin backend).
- **Dashboard** con 4 KPIs y 4 gráficas de pastel.
- **Tablas** de Quejas y Sugerencias con búsqueda, paginación y filtros.
- **Vista responsive** que conmuta a tarjetas estilo Gmail en móvil.
- **Selector de dispositivo** centrado en el navbar (Auto / PC / Tablet / Móvil)
  para previsualizar el layout sin redimensionar el navegador.
- **Sidebar oculta‑mostrable** desde el navbar.
- **Encabezados sticky** que permanecen visibles al scrollear.
- **Capa API aislada** lista para conectarse a un backend real.

Tecnologías: **Vite + React 19 + TypeScript + Tailwind v4 + Ant Design 5 +
@ant-design/plots + react-router-dom 6**.

---

## 1. Decisiones de arquitectura (lee primero)

1. **Capa de datos separada de la UI.** Todo lo que sea fetching, mocks y tipos
   vive en `src/api/`. La UI nunca importa mocks: importa funciones
   (`listQuejas`, `getDashboardStats`, etc.). Cuando llegue el backend, solo
   cambias el cuerpo de esas funciones — la UI no se entera.
2. **Aliases con `@api/*` y `@ui/*`** para que los imports sean legibles y
   refactorizables.
3. **Tailwind v4 (CSS-first).** No hay `tailwind.config.js`. La paleta y las
   fuentes se declaran dentro del CSS con la directiva `@theme`.
4. **AntD se controla con un solo `ConfigProvider`.** Ahí mapeas los tokens de
   color de la marca (`bioh-blue`, `bioh-green`, etc.) a los nombres semánticos
   de AntD (`colorPrimary`, `colorSuccess`, etc.).
5. **Estado global mínimo:** dos contextos — `AuthContext` y `ViewportContext`.
   Nada de Redux/Zustand; los datos vienen vía hooks que llaman a la API.
6. **Vista responsive controlada por dos cosas:** (a) breakpoints reales del
   navegador y (b) un `device` forzado por el switcher. Los componentes leen
   `effectiveDevice` y deciden qué renderizar.

---

## 2. Crear el proyecto desde cero

Desde una carpeta vacía:

```bash
npm create vite@latest . -- --template react-ts
npm install
npm install tailwindcss @tailwindcss/vite antd @ant-design/icons \
            @ant-design/plots react-router-dom
```

Borra los archivos demo:

- `src/App.css`
- `src/assets/` (svgs y png de demo)
- El contenido por defecto de `src/App.tsx` y `src/index.css`.

---

## 3. Configuración de Vite y TypeScript

### `vite.config.ts`

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@api': path.resolve(__dirname, './src/api'),
      '@ui': path.resolve(__dirname, './src/ui'),
    },
  },
})
```

**Por qué.** El plugin oficial de Tailwind v4 evita PostCSS manual. Los aliases
mantienen los imports cortos y nos obligan a respetar la frontera entre `api/`
y `ui/`.

### `tsconfig.app.json`

Agrega dentro de `compilerOptions`:

```json
"paths": {
  "@/*": ["./src/*"],
  "@api/*": ["./src/api/*"],
  "@ui/*": ["./src/ui/*"]
}
```

> No uses `baseUrl`: TypeScript 6 lo deprecó.

### `index.html`

Carga las fuentes desde Google Fonts:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&family=Open+Sans:wght@300;400;500;600;700&display=swap"
  rel="stylesheet"
/>
```

---

## 4. Tema y CSS global (`src/index.css`)

Estructura:

1. **Declarar el orden de capas** (importante: AntD debe ir antes que las
   utilities de Tailwind para que tus clases ganen sobre los estilos del
   componente).

   ```css
   @layer theme, base, antd, components, utilities;
   @import "tailwindcss";
   ```

2. **Estilos globales del body** — color base, fuente, reset de márgenes,
   antialias.

3. **Bloque `@theme {}`** con las variables — ahí defines la paleta `bioh-*` y
   las dos familias de fuente. Tailwind v4 las expone como utilidades:
   `bg-bioh-blue`, `text-bioh-orange-30`, `font-text-primary`, etc.

   ```css
   @theme {
     --font-text-primary: "Montserrat", sans-serif;
     --font-text-secondary: "Open Sans", sans-serif;

     --color-bioh-blue: #0071B3;
     --color-bioh-blue-10: #DFEAF5;
     /* ...resto de la paleta */
   }
   ```

4. **`@font-face` para MuseoSans** (queda dormante hasta que coloques los `.otf`
   en `public/fonts/MuseoSans/`).

---

## 5. Estructura de carpetas final

```
src/
├── api/                  ← capa de datos
│   ├── client.ts         ← request<T>() base + delay() para mocks
│   ├── types.ts          ← User, Queja, Sugerencia, DashboardStats
│   ├── auth.api.ts
│   ├── quejas.api.ts
│   ├── sugerencias.api.ts
│   ├── stats.api.ts
│   ├── index.ts          ← barrel
│   └── mocks/
│       ├── users.mock.ts
│       ├── quejas.mock.ts
│       ├── sugerencias.mock.ts
│       └── stats.mock.ts
├── ui/                   ← capa de presentación
│   ├── theme/antdTheme.ts
│   ├── context/
│   │   ├── AuthContext.tsx
│   │   └── ViewportContext.tsx
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useViewport.ts
│   │   ├── useQuejas.ts
│   │   ├── useSugerencias.ts
│   │   └── useStats.ts
│   ├── layouts/AppLayout.tsx
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Sidebar.tsx
│   │   ├── ViewportSwitcher.tsx
│   │   ├── PageHeader.tsx
│   │   ├── KpiCard.tsx
│   │   ├── ChartCard.tsx
│   │   ├── StatusBadge.tsx
│   │   ├── ProcedeBadge.tsx
│   │   ├── QuejaCard.tsx
│   │   └── SugerenciaCard.tsx
│   └── pages/
│       ├── LoginPage.tsx
│       ├── DashboardPage.tsx
│       ├── QuejasPage.tsx
│       └── SugerenciasPage.tsx
├── routes/
│   ├── AppRoutes.tsx
│   └── ProtectedRoute.tsx
├── App.tsx
├── main.tsx
└── index.css
```

Crea las carpetas vacías primero. Luego sigue el orden de los pasos siguientes.

---

## 6. Capa API

### 6.1 Tipos (`api/types.ts`)

Define los contratos que cruzan la frontera UI ↔ datos. Son los nombres
exactos que esperas que devuelva el backend real (en camelCase). Si tu API real
usa snake_case, transforma en `client.ts` o en cada `*.api.ts`.

Tipos clave:

- `User { id, nombre, email, rol, avatarUrl? }`
- `Queja { id, nombreMedico, fechaIngreso, estatus, dictamen, formaFarmaceutica, motivo, documentoUrl? }`
- `Sugerencia { id, nombre, fechaIngreso, sugerencia, categoria, documentoUrl? }`
- `DashboardStats` con totales y arreglos `{ name, value }[]` para cada gráfica.

### 6.2 `client.ts`

Una sola función `request<T>(path, init)` que:

- En modo mock (`USE_MOCKS = true` cuando no hay `VITE_API_URL`) lanza un error.
- En modo real hace `fetch(BASE_URL + path)` con `credentials: 'include'`.
- Expone `delay(ms)` para simular latencia en los mocks.

### 6.3 Mocks

Cada archivo bajo `api/mocks/` exporta arrays planos. Los nombres y motivos los
inventas tú; lo importante es:

- Generar fechas en formato `YYYY-MM-DD HH:mm:ss` (lo que renderizas tal cual).
- Mezclar dictámenes (PROCEDE/NO_PROCEDE) y estatus para que las gráficas y los
  filtros se vean realistas.

### 6.4 Funciones API

Cada `*.api.ts` expone funciones del tipo:

```ts
export async function listQuejas(params: ListParams = {}): Promise<Queja[]> {
  if (USE_MOCKS) {
    await delay()
    let result = [...mockQuejas]
    if (params.search) {
      const q = params.search.toLowerCase().trim()
      result = result.filter((x) => x.nombreMedico.toLowerCase().includes(q))
    }
    return result
  }
  return request<Queja[]>(`/quejas?search=${params.search ?? ''}`)
}
```

**La firma es la misma en mock y en real.** Esa es la regla de oro.

---

## 7. AuthContext y rutas protegidas

### 7.1 `AuthContext`

Mantiene `user | null` y dos métodos: `login(payload)` y `logout()`.
`login` llama a `authApi.login`, guarda el usuario en `localStorage` con la
clave `bioh_session`, y actualiza el estado. `logout` borra la clave y vacía el
estado.

Al montar, lee `localStorage` con `authApi.getCurrentUser()` para hidratar la
sesión y evitar que el usuario sea “expulsado” al refrescar.

### 7.2 `ProtectedRoute`

Componente que envuelve a todas las rutas privadas. Si `user === null`,
redirige a `/login` con `<Navigate replace />`. Si está cargando, muestra un
texto neutro.

### 7.3 `AppRoutes`

```
/login          → LoginPage (público)
/  (Protected)  → AppLayout
   /dashboard   → DashboardPage  (default)
   /quejas      → QuejasPage
   /sugerencias → SugerenciasPage
*               → Navigate /dashboard
```

---

## 8. ViewportContext (la clave del responsive)

Este contexto es el centro nervioso del cambio Tablas ↔ Cards y del switcher
de dispositivo.

```ts
type Device = 'auto' | 'desktop' | 'tablet' | 'mobile'
type EffectiveDevice = 'desktop' | 'tablet' | 'mobile'
```

- `device`: lo que el usuario eligió en el switcher.
- `autoDevice`: lo detectado por el ancho real del navegador
  (`< 768 → mobile`, `< 1024 → tablet`, sino `desktop`). Se actualiza con un
  listener de `resize`.
- `effectiveDevice = device === 'auto' ? autoDevice : device`.
- También vive aquí `sidebarOpen` con un `toggleSidebar()`.

**Por qué junto.** Sidebar y dispositivo están acoplados (en móvil real el
sidebar pasa a Drawer). Tener un solo contexto evita re-renders dobles.

---

## 9. Layout, Navbar y Sidebar

### 9.1 `AppLayout`

Estructura:

```
<div flex col>
  <Navbar />               ← sticky top-0, h-16
  {effective === 'mobile' ? <div h-12 />}   ← spacer para la 2da fila del navbar
  <div flex>
    <Sidebar />            ← drawer en móvil, inline en tablet/desktop
    <main>
      {device forzado tablet/mobile ? <DeviceFrame> : <>}
      <Outlet />
    </main>
  </div>
</div>
```

`DeviceFrame` es un wrapper visual que dibuja un “marco de dispositivo”
(rounded-[28px], borde negro, ring) cuando seleccionas Tablet o Móvil en el
switcher. Sirve para previsualizar; la UI real adentro no cambia su lógica
salvo por el `effectiveDevice`.

### 9.2 `Navbar`

Tres zonas con flex:

- **Izquierda**: botón hamburger (`MenuFoldOutlined`/`MenuUnfoldOutlined`) que
  llama `toggleSidebar` + brand (cuadrado degradado + texto).
- **Centro**: `<ViewportSwitcher />` envuelto en `mx-auto hidden sm:block`. En
  móvil real (`sm:hidden`) cae a una segunda fila debajo del navbar.
- **Derecha**: avatar del usuario con `<Dropdown>` de AntD que muestra el ítem
  “Cerrar sesión”.

`sticky top-0 z-30` garantiza que se quede arriba; el z-30 es mayor que el de
los `PageHeader` (z-10).

### 9.3 `Sidebar`

Lee `effectiveDevice` y `sidebarOpen` de `useViewport`.

- En **móvil**, renderiza un `<Drawer>` de AntD; el Drawer abre/cierra con
  `sidebarOpen`. Tras navegar, cierra automáticamente.
- En **tablet/desktop**, renderiza un `<aside>` inline de 240px de ancho. Si
  `sidebarOpen === false`, retorna `null` (no se renderiza, el `main` se
  estira).

El menú es un `<Menu mode="inline">` de AntD. La selección se calcula con
`location.pathname.startsWith(item.key)`.

---

## 10. ViewportSwitcher

Un único `<Segmented>` de AntD con 4 opciones:

- `auto` (icono `ExpandOutlined`)
- `desktop` (icono `DesktopOutlined`)
- `tablet` (icono `TabletOutlined`)
- `mobile` (icono `MobileOutlined`)

`value={device}` y `onChange` llama a `setDevice`. Es el único lugar donde el
usuario controla este estado.

---

## 11. PageHeader sticky

Componente trivial pero crítico para la UX. Plantilla:

```tsx
<div className="sticky top-16 z-10 border-b border-bioh-black-10
                bg-bioh-black-10/85 px-6 py-4 backdrop-blur md:px-8 md:py-5">
  <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
    <div>
      {greeting && <p className="text-xs text-bioh-black-70">{greeting}</p>}
      <h1 className="font-text-primary text-2xl font-extrabold md:text-3xl">{title}</h1>
      {subtitle && <p className="text-xs text-bioh-black-70">{subtitle}</p>}
    </div>
    {extra && <div className="shrink-0">{extra}</div>}
  </div>
</div>
```

Dos detalles:

- `top-16` = altura del navbar (64px). El header se pega justo debajo.
- `bg-bioh-black-10/85 backdrop-blur` da un efecto vidrio esmerilado para que
  el contenido al pasar atrás se siga insinuando.

---

## 12. KpiCard y ChartCard

### KpiCard

Tarjeta horizontal con cuadro de color (`bioh-blue-10/green-10/orange-10`),
icono grande, label en uppercase pequeñito, valor enorme y un hint en gris.

### ChartCard

Wrapper para `<Pie>` de `@ant-design/plots`. Configuración base:

```ts
{
  data,
  angleField: 'value',
  colorField: 'name',
  radius: 0.95,
  innerRadius: 0.6,                     // dona, no pastel sólido
  legend: { color: { position: 'right', itemMarker: 'circle' } },
  scale: { color: { range: paleta } },
  label: { text: 'value', style: { fontWeight: 600 } },
}
```

La paleta default mezcla los tonos `bioh-*`. Para el pie de **Dictamen** y
**Devoluciones** pasa una paleta de 2 colores: `['#0071B3', '#F26424']` y
`['#05B89B', '#F26424']` respectivamente.

---

## 13. Tarjetas estilo Gmail (`QuejaCard`, `SugerenciaCard`)

La idea: en móvil, cada fila de la tabla colapsa en una tarjeta clicable.
Cerrada muestra resumen; al hacer clic, se despliega con todos los campos.

Estructura:

```tsx
<article className="rounded-xl border bg-white shadow-sm transition ...">
  <button onClick={() => setOpen(!open)} className="flex w-full gap-3 p-4">
    <Avatar>{iniciales}</Avatar>
    <div className="flex-1 min-w-0">
      {/* línea 1: nombre + fecha */}
      {/* línea 2: #id · meta */}
      {/* línea 3: preview con line-clamp-1 */}
      {/* línea 4: badges */}
    </div>
    {open ? <UpOutlined /> : <DownOutlined />}
  </button>

  {open && <div className="border-t p-4 space-y-3">{/* detalle completo */}</div>}
</article>
```

Trucos:

- `min-w-0` en el contenedor flex es indispensable para que `truncate` y
  `line-clamp-N` funcionen dentro de un flex.
- Las iniciales se calculan tomando la primera letra de cada palabra
  (máx. 2).
- Cuando `open === true`, cambias el borde a `bioh-blue-30` (queja) o
  `bioh-green-30` (sugerencia) y subes la sombra para retroalimentar el
  estado expandido.

---

## 14. Páginas

Las tres páginas privadas siguen el mismo esqueleto:

```tsx
<>
  <PageHeader title="…" subtitle="…" extra={<input de búsqueda />} />
  <div className="px-4 py-6 md:px-8 md:py-8">
    {effectiveDevice === 'mobile' ? <CardList /> : <DesktopTable />}
  </div>
</>
```

### LoginPage

Centrada con gradiente `bioh-blue-10 → white → bioh-green-10`, blobs blur de
decoración, card translúcida con `<Form>` de AntD. `initialValues` precargado
con `admin@bioh.mx / demo123` para evitar fricción en demos. `onFinish`
llama a `auth.login(values)` y navega a `/dashboard`.

### DashboardPage

`useStats()` para cargar. Mientras carga, muestra 4 `<Skeleton />`. Cuando
hay datos: 4 KPIs en grid `sm:grid-cols-2 xl:grid-cols-4` y luego 4
`ChartCard` en grid `lg:grid-cols-2`.

### QuejasPage / SugerenciasPage

Hooks: `useQuejas(search)` / `useSugerencias(search)`. Estado local solo
para el `search`. Filtros y orden son del propio `<Table>` de AntD.

---

## 15. Tema de AntD (`ui/theme/antdTheme.ts`)

Mapeo crítico:

```ts
token: {
  colorPrimary: '#0071B3',
  colorSuccess: '#05B89B',
  colorWarning: '#F26424',
  colorError:   '#F26424',
  colorTextBase:'#231F20',
  colorBgLayout:'#E6E7E9',
  fontFamily:   'Montserrat, ui-sans-serif, system-ui, sans-serif',
  borderRadius: 10,
  controlHeight: 38,
}
```

Y por componente: cabeceras de `Table` en `bioh-blue` con texto blanco;
items del `Menu` con `itemSelectedBg = bioh-blue-10`. El resto se mantiene
en defaults.

---

## 16. App.tsx (raíz)

Orden de providers (importa el orden):

```tsx
<ConfigProvider theme={antdTheme} locale={esES}>
  <BrowserRouter>
    <AuthProvider>
      <ViewportProvider>
        <AppRoutes />
      </ViewportProvider>
    </AuthProvider>
  </BrowserRouter>
</ConfigProvider>
```

`AuthProvider` antes de `ViewportProvider` porque la sidebar/drawer dependen de
si hay usuario o no (algunos componentes leen ambos).

---

## 17. Conectar a un backend real

Cuando tengas API:

1. Crea `.env` con `VITE_API_URL=https://tu-backend/api`.
2. Reemplaza el cuerpo de cada función bajo `src/api/*.api.ts`:
   ```ts
   export async function listQuejas(params: ListParams = {}) {
     return request<Queja[]>(`/quejas?search=${params.search ?? ''}`)
   }
   ```
3. Borra `src/api/mocks/` y los `import` correspondientes.
4. Si tu backend usa snake_case, mapea ahí mismo o normaliza en `client.ts`.

La UI no requiere ningún cambio.

---

## 18. Comandos útiles

```bash
npm run dev      # http://localhost:5173
npm run build    # tsc -b && vite build
npm run preview  # sirve dist/
npm run lint     # eslint .
```

---

## 19. Checklist rápido para verificar que está funcional

- [ ] Refresh en `/dashboard` mantiene sesión (localStorage hidrata).
- [ ] Cerrar sesión en el dropdown vuelve a `/login`.
- [ ] Switcher en móvil cambia a tarjetas tipo email; clic expande detalle.
- [ ] Sidebar se oculta con el botón del navbar; en móvil aparece como Drawer.
- [ ] Al hacer scroll, navbar y `PageHeader` permanecen pegados arriba.
- [ ] Build sin errores de tipos: `npm run build`.

---

## 20. Convenciones que me ahorraron tiempo

- **Nada de `useEffect` para fetching crudo en componentes**: cada lista tiene
  su hook (`useQuejas`, etc.) que encapsula `loading`, `error` y cancelación
  vía `cancelled = true` en el cleanup.
- **Imports absolutos** (`@ui/...`, `@api/...`) para mover archivos sin romper.
- **Una función = una responsabilidad**: `Navbar` no sabe nada del Drawer; el
  Sidebar lo decide internamente leyendo el contexto.
- **CSS solo en `index.css`.** Todo lo demás es Tailwind o `style` por
  componente. Evita `*.module.css` y `<style jsx>`.
# dashboardUI
