# Week 04: Global State with Zustand - Building Administration

This project implements a React Native application with a bottom Tab Navigator, containing an nested Stack Navigator, and integrates the Zustand global state library for shared status between screens.

## Domain Adaptation: Building Administration
The app handles four core resources for building administration:
1. **Units**: Condominium units, apartments, or offices.
2. **Owners**: Contact info of landlords/tenants.
3. **Fees**: Monthly maintenance payments or extraordinary fees.
4. **Maintenance**: Pending or active elevator repairs, lighting, structural leaks, etc.

## Features Implemented
- **Zustand Saved Store (`savedStore.ts`)**: Handles saving items to an "Attention List" (bookmark/flag items). Includes state actions: `addItem`, `removeItem`, `clearAll`, and helper `isItemSaved`.
- **Dynamic Tab Badge**: The "Saved" tab displays a real-time badge count of the items saved in the Zustand store.
- **HomeScreen**: Renders polymorphic item cards displaying relevant info for each resource (e.g., area for units, amount for fees, priority for maintenance requests).
- **DetailScreen**: Fetches full details from mock data and features a toggle button to add/remove the item from the Saved store.
- **SavedScreen**: Lists all saved items, allowing individual removal or wiping the entire list with a "Clear All" action.
- **Unified Style Tokens**: Unified style tokens aligned with previous weeks' styles.
