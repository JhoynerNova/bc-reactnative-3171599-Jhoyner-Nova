# 🏢 Administración de Edificios — Semana 03

**Estudiante:** Jhoyner Arley Nova Oviedo  
**Dominio asignado:** Administración de Edificios  
**Recursos:** Units, Owners, Fees, Maintenance

---

## Descripción del Dominio

Mi dominio es la **administración de edificios residenciales y comerciales**. La app permite navegar entre los cuatro recursos principales de un conjunto residencial:

- **Unidades (Units):** Apartamentos y oficinas con piso, área y estado de ocupación.
- **Propietarios (Owners):** Dueños de las unidades con datos de contacto.
- **Cuotas (Fees):** Cobros de administración y servicios con estado de pago.
- **Mantenimiento (Maintenance):** Solicitudes de reparación con prioridad y estado.

---

## Descripción de las Pantallas

### 1. HomeScreen (Lista) — Tab "Edificio"
La pantalla principal muestra una `FlatList` con los 12 elementos del edificio. Cada tarjeta tiene un emoji según el tipo de recurso (🏢, 👤, 💰, 🔧), el nombre, descripción y un badge de estado con color semántico. Al presionar un item, se navega a la pantalla de detalle pasando todos los params tipados.

### 2. DetailScreen (Detalle) — Stack anidado
Muestra toda la información del elemento seleccionado. El título del header se actualiza dinámicamente con el nombre del item usando `route.params.name`. Los campos se renderizan condicionalmente según el `type` del recurso:
- Unidades: número, piso, área, estado de ocupación
- Propietarios: email, teléfono, unidades asociadas
- Cuotas: monto en COP, categoría, mes, estado de pago
- Mantenimiento: ubicación, fecha de reporte, prioridad, estado

### 3. FavoritesScreen — Tab "Prioritarios"
Muestra los 4 elementos que requieren más atención del administrador: la unidad principal, un propietario activo, una reparación urgente y una cuota vencida. Cada tarjeta tiene una estrella ⭐ y su badge de estado.

---

## Decisiones de Diseño

### 1. Params tipados completos
Decidí pasar todos los campos del item como params al `HomeDetail` en vez de solo el `id`. Esto permite que el `DetailScreen` muestre toda la información sin necesitar acceder al array de datos directamente. Todos los tipos están definidos en `HomeStackParamList` sin usar `any`.

### 2. Iconos con Ionicons
Usé `business` y `business-outline` para la pestaña Home (por el tema de edificios) y `star`/`star-outline` para Favoritos. Los colores activo/inactivo usan `COLORS.accent` (#61DAFB) y `COLORS.textSecondary`.

### 3. Stack anidado en Home
El Stack Navigator está anidado dentro del Tab "Home" para que la navegación Lista → Detalle mantenga visible la tab bar. El `headerShown: false` en el Tab evita el doble header.

### 4. Título dinámico en el header del detalle
Usé `options={({ route }) => ({ title: route.params.name })}` para que el header muestre el nombre del elemento seleccionado.

### 5. Componentes Field y StatusField reutilizables
En `DetailScreen` creé dos subcomponentes internos (`Field` y `StatusField`) para no repetir el patrón de label+value en cada campo. El `StatusField` renderiza un badge coloreado.

---

## Requisitos Cumplidos

| Requisito | Estado |
|-----------|--------|
| Tab Navigator con 2+ tabs | ✅ (Edificio + Prioritarios) |
| Stack Navigator anidado con detalle | ✅ |
| Params tipados con `RootTabParamList` y `HomeStackParamList` | ✅ |
| Iconos en tab bar con `@expo/vector-icons` (Ionicons) | ✅ |
| `tabBarActiveTintColor` con `#61DAFB` | ✅ |
| Header con título descriptivo por pantalla | ✅ |
| `NavigationContainer` configurado | ✅ |
| `useNavigation` tipado en HomeScreen | ✅ |
| `route.params` tipado en DetailScreen | ✅ |
| App funcional en simulador Android | ✅ |
| TypeScript sin `any` | ✅ |

---

## Estructura del Proyecto

```
starter/
├── App.tsx                         ← NavigationContainer + registerRootComponent
├── src/
│   ├── navigation/
│   │   ├── RootNavigator.tsx       ← Tab + Stack anidado
│   │   └── types.ts                ← RootTabParamList, HomeStackParamList
│   ├── screens/
│   │   ├── HomeScreen.tsx          ← FlatList con navegación a detalle
│   │   ├── DetailScreen.tsx        ← Detalle con params tipados
│   │   └── FavoritesScreen.tsx     ← Elementos prioritarios
│   ├── data/
│   │   └── mockData.ts             ← 12 items + 4 favoritos
│   ├── types/
│   │   └── index.ts                ← Interface Item con 4 tipos de recurso
│   └── theme/
│       └── index.ts                ← COLORS, TYPOGRAPHY, SPACING, RADIUS
```

---

## Cómo ejecutar

```bash
cd starter
pnpm install
pnpm start
```
