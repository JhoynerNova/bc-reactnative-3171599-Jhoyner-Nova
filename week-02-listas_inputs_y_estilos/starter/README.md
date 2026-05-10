# 🏢 Administración de Edificios — Semana 02

**Estudiante:** Jhoyner Arley Nova Oviedo  
**Dominio asignado:** Administración de Edificios  
**Recursos:** Units, Owners, Fees, Maintenance

---

## Descripción del Dominio

Mi dominio es la **administración de edificios residenciales y comerciales**. La app permite gestionar los cuatro recursos principales que se manejan en un conjunto residencial:

- **Unidades (Units):** Apartamentos y oficinas del edificio, con su piso, área y estado de ocupación.
- **Propietarios (Owners):** Personas dueñas de las unidades, con datos de contacto y unidades asociadas.
- **Cuotas (Fees):** Cobros de administración, servicios y cuotas extraordinarias con su estado de pago.
- **Mantenimiento (Maintenance):** Solicitudes de reparación y mantenimiento con prioridad y estado.

---

## Descripción de las Pantallas

### Pantalla Principal (HomeScreen)

La app tiene una sola pantalla que muestra:

1. **Encabezado** con el nombre del edificio ("Edificio Central") y el subtítulo "Administración de Edificios".
2. **Barra de búsqueda** que filtra en tiempo real por nombre y descripción de los elementos.
3. **Contador de resultados** que muestra cuántos items coinciden con la búsqueda actual.
4. **Lista de elementos** (`FlatList`) con 12 items que representan los 4 tipos de recursos (3 unidades, 3 propietarios, 3 cuotas, 3 solicitudes de mantenimiento).
5. **Estado vacío** personalizado con un emoji de construcción 🏗️ y un mensaje que indica qué se puede buscar.

### Tarjeta de Elemento (ItemCard)

Cada tarjeta muestra:
- Un **emoji** según el tipo de recurso (🏢 unidad, 👤 propietario, 💰 cuota, 🔧 mantenimiento).
- El **nombre** del elemento y su **descripción**.
- **Campos específicos** según el tipo (ej: piso y área para unidades, monto para cuotas).
- Un **badge de estado** con color dinámico (verde para disponible/pagado, amarillo para pendiente, rojo para vencido/urgente).
- Una **etiqueta de tipo** en la parte inferior para identificar rápidamente la categoría.

---

## 💡 Decisiones de Diseño

### 1. Interfaz unificada con campo `type`
Decidí usar una sola interfaz `Item` con un campo `type` que diferencia entre los 4 recursos, en lugar de crear 4 interfaces separadas. Esto simplifica el uso de `FlatList` porque todos los datos viven en un solo array. Los campos específicos de cada tipo son opcionales, lo que mantiene la flexibilidad.

### 2. Filtrado por nombre y descripción
Además de filtrar por `name`, también incluí la `description` en la búsqueda. Esto hace que la búsqueda sea más útil porque el usuario puede encontrar items escribiendo palabras clave que aparecen en la descripción (por ejemplo, "balcón" o "ascensor").

### 3. Badges de estado con colores semánticos
Usé colores del theme (`success`, `warning`, `error`, `info`) para los badges de estado. Así el usuario puede identificar de un vistazo si algo está pagado (verde), pendiente (amarillo) o vencido (rojo). Los colores de fondo son semitransparentes (`#22` = 13% opacidad) para que no sean tan invasivos.

### 4. Emojis como iconos
En vez de instalar una librería de iconos como `react-native-vector-icons`, usé emojis nativos (🏢, 👤, 💰, 🔧) para identificar cada tipo de recurso. Es más simple, no requiere dependencias adicionales y funciona tanto en iOS como en Android.

### 5. Tema oscuro
Mantuve el tema oscuro que venía en el starter porque creo que se ve más profesional y es más cómodo para la vista. Solo ajusté el color de acento que ya venía configurado (`#61DAFB`).

### 6. Datos en pesos colombianos
Los montos de las cuotas están en pesos colombianos (COP) y se formatean con `toLocaleString('es-CO')` para que muestren los separadores de miles correctamente.

---

## ✅ Requisitos Cumplidos

| Requisito | Estado |
|-----------|--------|
| FlatList con `keyExtractor` por ID | ✅ |
| TextInput con búsqueda en tiempo real | ✅ |
| `useMemo` para filtrado | ✅ |
| `useCallback` para `renderItem` y empty state | ✅ |
| Componente `ItemCard` con 3+ campos | ✅ |
| Estado vacío personalizado | ✅ |
| `KeyboardAvoidingView` | ✅ |
| Constantes de tema (`COLORS`, `TYPOGRAPHY`, `SPACING`) | ✅ |
| TypeScript sin `any` | ✅ |
| Mínimo 10 items en mockData | ✅ (12 items) |
| `ItemSeparatorComponent` | ✅ |

---

## 🗂️ Estructura del Proyecto

```
starter/
├── App.tsx                    ← Punto de entrada con SafeAreaView
├── src/
│   ├── types/
│   │   └── index.ts           ← Interfaces y tipos del dominio
│   ├── data/
│   │   └── mockData.ts        ← 12 items mock (units, owners, fees, maintenance)
│   ├── components/
│   │   └── ItemCard.tsx       ← Tarjeta con renderizado condicional por tipo
│   ├── screens/
│   │   └── HomeScreen.tsx     ← Pantalla principal con FlatList + búsqueda
│   └── theme/
│       └── index.ts           ← COLORS, TYPOGRAPHY, SPACING, RADIUS
```

---

## 🚀 Cómo ejecutar

```bash
cd starter
pnpm install
pnpm start
```
