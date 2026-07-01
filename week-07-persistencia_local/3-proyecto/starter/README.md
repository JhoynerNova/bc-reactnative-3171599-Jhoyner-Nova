# Week 07: Local Persistence - Building Administration

This project implements three forms of local data storage inside the Building Administration React Native app:
1. **MMKV**: Fast, synchronous storage for user preferences.
2. **AsyncStorage**: Caching network data for offline usage.
3. **Expo SecureStore**: Encrypted storage for sensitive credentials.

## Domain Adaptation: Building Administration
The persistence layer works directly with units, owners, fees, and maintenance requests.

## Features Implemented
- **MMKV Preferences (`usePreferences.ts`)**:
  - `compactMode`: Boolean setting to toggle a compact list view.
  - `sortOrder`: Sorts the home item list alphabetically (A-Z / Z-A) dynamically in memory.
  - `itemsPerPage`: Selectable limit for item paging.
- **AsyncStorage Offline Cache (`useItems.ts`)**:
  - Saves the mapped items array to local cache when a network request completes successfully.
  - Falls back to cached data if the API request fails (e.g. offline status).
  - Displays a yellow warning banner at the top of the `HomeScreen` if cached data is active: `⚠️ Offline — Showing locally cached data`.
- **Expo SecureStore Section (`SettingsScreen.tsx`)**:
  - `Save Token`: Saves a simulated session JWT securely.
  - `Read Token`: Pulls the token from key-chain/keystore and displays a masked version (`ADM•••T273`) on the UI.
  - `Delete Token`: Removes the credential securely.
- **RootNavigator**: Unified styling and localized English headers.
