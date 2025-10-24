# Lexoria - React Native Expo App Copilot Instructions

## Architecture Overview

This is a React Native Expo app built with **Expo Router** for file-based routing, **Clerk** for authentication, **NativeWind** for styling, and **React Native Reusables** UI components.

### Key Stack Components
- **Framework**: Expo with TypeScript
- **Linting**: Biome for linting/formatting
- **State Management**: Zustand for local state, TinyBase for structured data
- **Querying**: React Query for server state
- **Run-time**: bun for local dev and production builds
- **Routing**: Expo Router with Stack/Tabs navigation in `src/app/`
- **Auth**: Clerk with protected routes using `Stack.Protected` guards
- **Styling**: TailwindCSS via NativeWind + CSS variables for theming
- **UI**: React Native Reusables (`@rn-primitives/*`) with BASE_UI alias
- **Storage**: MMKV for persistent small data and TinyBase for structured data
- **i18n**: react-i18next with RTL support
- **Notifications**: react-native-toast-message for user feedback

## Critical Path Import Aliases

```typescript
"BASE_UI/*": ["src/lib/ui/primitives/*"],  // UI components
"@/*": ["src/*"],                          // App code
"UI/*": ["src/lib/ui/*"],                  // Theme/utils
"ASSETS/*": ["assets/*"]                   // Static assets
```

## Authentication Architecture

**Protected Routing Pattern** (`src/app/_layout.tsx`):
- Use `Stack.Protected` with `guard={isSignedIn}` for authenticated routes
- Navigate to `(app)` group, not specific screens like `(app)/desks`
- Auth screens in `(auth)/` folder are only shown when NOT signed in

**Key Auth Components**:
- Forms in `src/common/components/` (sign-in-form.tsx, etc.)
- Social auth via `SocialConnections` component
- User session managed by Clerk's `useAuth()` hook

## UI & Styling Patterns

**Component Usage**:
```tsx
import { Button } from 'BASE_UI/button';
import { Text } from 'BASE_UI/text';
// NOT from react-native directly
```

**Theme System**:
- CSS variables defined in `src/lib/ui/theme.ts` (light/dark themes)
- `ThemeHydrator` component synchronizes stored theme with NativeWind
- Use `useColorScheme()` from NativeWind, not React Native

**Styling Conventions**:
- Use Tailwind classes: `className="flex-1 px-4 py-2"`
- Theme colors: `text-foreground`, `bg-background`, `border-border`
- Responsive: `web:mx-2`, `sm:border-border`

## Navigation Patterns

**Expo Router Structure**:
```
src/app/
├── _layout.tsx           # Root stack with auth guards
├── (app)/               # Protected app screens
│   ├── _layout.tsx      # Tabs navigation
│   ├── index.tsx        # Default tab
│   └── desks.tsx        # Named tab (as "decks")
└── (auth)/              # Auth screens
    ├── sign-in.tsx
    └── sign-up/         # Nested auth flow
```

**Screen Options Pattern**:
- Use `Stack.Screen options={}` for header customization
- Custom headers via function: `header: () => <CustomComponent />`
- Tab icons from Lucide: `tabBarIcon: ({ color }) => <Icon as={BookOpen} color={color} />`

## Development Workflows

**Essential Commands**:
```bash
bun run dev          # Start development server
bun run lint         # Biome linting/formatting
bun run web:https    # HTTPS proxy for web (uses tools/start-https-proxy.js)
npx expo install ... # Install new dependencies
```

**File Organization**:
- Pages/screens: `src/app/` (file-based routing)
- Reusable components: `src/common/components/`
- UI primitives: `src/lib/ui/primitives/` (auto-generated, don't edit)
- Types: `src/common/types/`
- Utils: `src/lib/`
- Database logic: `src/lib/db/`


## Code Quality Standards

**Biome Configuration**:
- 100 character line width
- Single quotes, trailing commas
- 2-space indentation
- Import organization enabled
- Excludes `src/lib/ui/primitives/` from linting

**TypeScript Patterns**:
- Strict mode enabled
- Use proper typing for Clerk auth states
- Import types with `type` keyword: `type ColorSchemeType`

## Common Pitfalls to Avoid

1. **Don't import React Native components directly** - use BASE_UI aliases
2. **Don't navigate to specific tab routes** - use group navigation like `(app)`
3. **Don't edit files in `src/lib/ui/primitives/`** - they're auto-generated
4. **Don't use React Native's `useColorScheme`** - use NativeWind's version
5. **Always check `isLoaded` before Clerk operations** - prevents race conditions
6. **Don't use {var&&(...)} pattern** - use ternary operators for conditional rendering

## Integration Points

**Clerk Auth Flow**:
- Social providers: Apple, GitHub, Google (configured in Clerk dashboard)
- Email verification flow in `(auth)/sign-up/verify-email.tsx`
- Password reset via `(auth)/forgot-password.tsx` → `(auth)/reset-password.tsx`

**Theme Persistence**:
- `ThemeHydrator` loads theme on app start from MMKV storage
- `SELECTED_THEME` key in storage for user preference
- Supports system theme detection and manual override