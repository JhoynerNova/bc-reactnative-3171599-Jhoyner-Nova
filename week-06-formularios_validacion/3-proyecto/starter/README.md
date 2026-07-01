# Week 06: Forms with React Hook Form + Zod - Building Administration

This project implements form validation using React Hook Form and Zod schemas inside the Building Administration React Native app.

## Domain Adaptation: Building Administration
The app validates polymorphic fields conditionally using Zod's `superRefine` method.

## Features Implemented
- **Zod Schema (`itemSchema.ts`)**: Defines data validation schemas for Building Administration:
  - Conditionally validates fields based on selected `type` (e.g. unit number is required only if it is a Unit, email/phone are required only for Owners, amount/billing month are required for Fees, and location is required for Maintenance requests).
- **Reusable `FormField` (`FormField.tsx`)**: Reusable component wrapping React Hook Form `Controller` and standard `TextInput` with error styling and dynamic messaging.
- **HomeScreen**: Renders existing items, with navigation to `EditScreen` when an item is selected.
- **CreateScreen**: Connects `useForm` and validation schema resolver to handle item creation, with inputs shown dynamically based on the watched `type`.
- **EditScreen**: Populates form default values by calling `reset()` in a `useEffect` when item details load, validates user edits, and executes the `useUpdateItem` mutation.
