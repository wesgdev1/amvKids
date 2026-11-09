---
name: amvkids-frontend
description: Convenciones de código del frontend AMV Kids (React + Vite). Usar SIEMPRE que se cree o modifique una funcionalidad en este proyecto (nueva sección del panel admin, conexión a un endpoint del backend, hooks de datos, componentes, formularios, tablas, detalle) para que el código quede igual al estilo del equipo: capas api → domain → components, react-bootstrap + emotion, Swal, textos en español.
---

# Cómo programamos en el frontend de AMV Kids

Stack: React 18 + Vite, react-router-dom v6, axios, react-bootstrap, `@emotion/styled`,
`sweetalert2`, `react-bootstrap-typeahead`, `bootstrap-icons`, `prop-types`.
Backend: Express + Prisma, responde `{ data, message? }`.

Antes de escribir, mira una funcionalidad parecida ya hecha y cópiale el estilo.
Referencias buenas y recientes: `ugcCreators/`, `coupons/`, `prestamos/`.

## 1. Estructura por funcionalidad (3 capas)

Para una funcionalidad `xxx`:

```
src/api/xxx/xxx.js                 → llamadas HTTP (una función por endpoint)
src/domain/xxx/useXxx.jsx          → hooks con estado (data, loading, error, acciones)
src/components/xxx/                → UI
    Xxx.jsx / XxxTienda.jsx        → página principal (listado)
    XxxTable.jsx                   → tabla del listado
    XxxForm.jsx                    → formulario (modal o card)
    XxxDetail.jsx                  → detalle (useParams)
    StyledComponents.jsx           → estilos emotion de la sección
    utils.js                       → helpers (formatDate, getErrorMessage, ...)
```

Rutas del panel en `src/components/profile/ProfileRoutes.jsx`, envueltas en `<AdminRoute>`:
`/profile/xxx` y `/profile/xxx/:id`. Enlace en `src/components/sidebar/SideBar.jsx`
(`NavLinkStyled` + icono `bi bi-*`) y en `NavBarComponent.jsx` si aplica.

Solo tocar archivos de la funcionalidad pedida (más la ruta/enlace necesarios).

## 2. Capa API (`src/api/xxx/xxx.js`)

Siempre con la instancia `http` (ya agrega el token Bearer y maneja 401).
Siempre el mismo molde: try/catch, retorna `{ data: response.data }`, rechaza el error.

```js
import { instance as http } from "../http";

export const getAllXxx = async (params = {}) => {
  try {
    const { data: response } = await http.get(`/xxx`, { params });
    return { data: response.data };
  } catch (error) {
    return Promise.reject(error);
  }
};

export const createXxx = async (payload) => {
  try {
    const { data: response } = await http.post(`/xxx`, payload);
    return { data: response.data, message: response.message };
  } catch (error) {
    return Promise.reject(error);
  }
};
```

Nombres: `getAllXxx`, `getXxxById`, `createXxx`, `updateXxx` (PUT/PATCH), `deleteXxx`,
y acciones específicas en español si el endpoint lo es (`devolverItemPrestamo`).

## 3. Capa domain (hooks)

Patrón fijo: `useState` para data/loading/error, función `fetchXxx` con
`setLoading(true)` → `setError("")` → try/catch/finally, `useEffect` que la llama.
Errores como mensaje en español para el usuario. Acciones que mutan llaman al api
y luego refrescan (o usan el objeto que devuelve el backend con `setXxx(response.data)`).
Varios hooks relacionados pueden vivir en el mismo archivo.

```js
import { useEffect, useState } from "react";
import { getAllXxx, createXxx } from "../../api/xxx/xxx";

export const useXxxs = (filters = {}) => {
  const [xxxs, setXxxs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchXxxs = async () => {
    setLoading(true);
    setError("");
    try {
      const params = { ...(filters.state && { state: filters.state }) };
      const response = await getAllXxx(params);
      setXxxs(response.data || []);
    } catch {
      setError("No se pudieron cargar los xxx.");
    } finally {
      setLoading(false);
    }
  };

  const addXxx = async (payload) => {
    const response = await createXxx(payload);
    await fetchXxxs();
    return response;
  };

  useEffect(() => {
    fetchXxxs();
  }, [filters.state]);

  return { xxxs, loading, error, fetchXxxs, addXxx };
};

// Detalle: useXxx(id) → { xxx, loading, error, fetchXxx, ...acciones }
// useEffect(() => { if (id) fetchXxx(); }, [id]);
```

(El warning `exhaustive-deps` en estos `useEffect` es aceptado en el proyecto.)

## 4. Componentes

- `export const Componente = () => {}` (named export, nada de default).
- Componentes de react-bootstrap: `Alert, Button, Form, Modal, Spinner, Table`.
- Iconos: `<i className="bi bi-..." />`. Emojis en títulos de página (`📦 Préstamos`).
- `PropTypes` en todo componente que reciba props.
- Formularios con `useState` por campo (`formName`, `formLoading`, `formError`,
  `formSuccess`), `handleSubmit` con `e.preventDefault()`, validación simple y
  mensaje de error: `err?.response?.data?.message || err?.message || "Error al ..."`.
- Estados de vista, siempre en este orden:
  ```jsx
  {loading && <div style={{ textAlign: "center", padding: "3rem" }}><Spinner style={{ color: "#390688" }} /></div>}
  {error && !loading && <Alert variant="danger">{error}</Alert>}
  {!loading && !error && list.length === 0 && <EmptyState>...</EmptyState>}
  {!loading && list.length > 0 && <XxxTable ... />}
  ```
- Botón con carga: `{formLoading ? (<><Spinner size="sm" className="me-2" />Guardando...</>) : "Guardar"}`.
- Navegación con `useNavigate()`; detalle con `navigate(`/profile/xxx/${id}`)` y botón
  `BackBtn` "← Volver a xxx".
- Confirmaciones y resultados con SweetAlert2:
  ```js
  const result = await Swal.fire({
    title: "¿Eliminar ...?", text: "...", icon: "warning",
    showCancelButton: true, confirmButtonColor: "#3085d6", cancelButtonColor: "#d33",
    confirmButtonText: "Si", cancelButtonText: "No",
  });
  if (!result.isConfirmed) return;
  ```
  Éxito: `Swal.fire({ icon: "success", title: "...", text: "..." })`.
- Búsqueda/selección en listas largas (modelos, tiendas, usuarios): `Typeahead` de
  `react-bootstrap-typeahead` (importar su CSS), con `clearButton`, `emptyLabel` en
  español y `renderMenuItemChildren`. Para filtros, placeholder "Todos ... (escribe para buscar)".
  Envolverlo en un componente reutilizable que reciba `value` (id) y `onChange(id)`.
- Fechas: `toLocaleString("es-CO", {...})`; enviar al backend en ISO
  (`new Date(valor).toISOString()`); inputs `datetime-local` con helper `toDateTimeLocal`.
- Imagen de modelo: `model.images.find((img) => img.isPrimary) || model.images[0]`.
- Tipos de usuario como strings exactos: `"Admin"`, `"Preparador"`, `"Cliente"`,
  `"Reventa"`, `"Tienda Aliada"`.

## 5. Estilos (`StyledComponents.jsx` de cada sección)

`import styled from "@emotion/styled";` — estilos de la sección en su propio archivo,
props transitorias con `$` (`$variant`, `$active`, `$state`). Inline `style={{}}`
solo para ajustes pequeños.

Paleta y look:
- Morado principal `#390688`, degradado `linear-gradient(135deg, #390688 0%, #6d28d9 100%)`.
- Verde botón `#90ff69` (texto `#390688`), hover `#73ccfd`; desde `theme.colors`
  (`buttonColor`, `mainColor`, `secondaryColor`) con fallback.
- Éxito `#16a34a→#22c55e`, alerta `#d97706→#f59e0b`, peligro `#dc2626→#ef4444`.
- Texto gris `#6c757d` / `#4b5563`, bordes `rgba(57, 6, 136, 0.1)`.
- Títulos de página: `font-family: "Anton", sans-serif`, 1.8rem, 800.
- Cards blancas `border-radius: 16px`, sombra suave morada; stat cards con degradado,
  `stat-value` grande y `stat-label` en mayúsculas.

Piezas típicas: `XxxPageWrapper` (padding 1.5rem, max-width 1200px), `PageHeaderStyled`,
`StatsRow` + `StatCard`, `CardStyled` / `CreateFormCard` con `.card-title`,
`SectionHeader` con `.count-badge`, `EmptyState`, `CreateBtn` (styled(Button) con theme),
`DetailWrapper`, `BackBtn`, `InfoBanner`, badges de estado redondeados (`border-radius: 99px`).

## 6. Textos y estilo general

- Todo el texto visible y los comentarios en español; nombres de variables mezclan
  español/inglés como el backend (`prestamo`, `devuelto`, `loading`, `fetchXxx`).
- Plurales a mano: `{n} cupón{n !== 1 ? "es" : ""}`.
- Comentarios cortos explicando el porqué (`// Cada par es una fila ...`).
- Comillas dobles, punto y coma, 2 espacios (Prettier).

## 7. Verificar al terminar

```
npx eslint --ext js,jsx src/components/xxx src/domain/xxx src/api/xxx
npx vite build
```
Sin errores (los warnings de `exhaustive-deps` en hooks son aceptados).
