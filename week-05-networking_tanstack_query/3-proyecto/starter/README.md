# Week 05: Networking and TanStack Query v5 - Building Administration

This project integrates networking capabilities to connect the Building Administration React Native app to a REST API using Axios and TanStack Query v5.

## Domain Adaptation: Building Administration
The app calls the mock API endpoints (proxied via JSONPlaceholder `/posts`) and maps the payload dynamically to the building administration domain model:
- **Units**: mapped dynamically based on item ID.
- **Owners**: mapped contact details and owned units.
- **Fees**: mapped administration billing statements.
- **Maintenance**: mapped repair requests with priority levels.

## Features Implemented
- **Axios Client (`api.ts`)**: Configures central connection settings and global interceptors.
- **Query Hooks (`useItems.ts`)**:
  - `useItems`: Fetches all resources and maps them to domain types.
  - `useItemById`: Fetches a single building resource by ID.
  - `useCreateItem`: Mutation hook executing a POST request to add a new building resource and automatically invalidating cache upon success.
  - `useDeleteItem`: Mutation hook to delete a resource.
- **HomeScreen**: Implements pulling from network using `useItems`, pull-to-refresh (`onRefresh`), loading state (`ActivityIndicator`), error feedback, empty states, and a FAB to navigate to CreateScreen.
- **DetailScreen**: Fetches details for the specific item using `useItemById` with a clean error fallback and loader.
- **CreateScreen**: Renders a modal form allowing the user to select the resource type (`unit`, `owner`, `fee`, `maintenance`) and inputs, sending the mutation to the backend.
