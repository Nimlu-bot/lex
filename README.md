# Lexoria - Language Learning App

A React Native Expo app with Fastify backend and Better Auth authentication, using a pnpm monorepo structure.

## Project Structure

```
lexoria_v3/
├── apps/
│   ├── mobile/          # Expo React Native app
│   └── backend/         # Fastify + Better Auth server
├── packages/
│   └── shared/          # Shared types and utilities
├── docker-compose.yml   # PostgreSQL container
└── .env                 # Root environment variables
```

## Tech Stack

### Mobile App
- **Framework**: Expo with TypeScript
- **Routing**: Expo Router (file-based)
- **Authentication**: Better Auth React client
- **Styling**: TailwindCSS via NativeWind
- **UI Components**: React Native Reusables
- **Database**: TinyBase (local IndexedDB/SQLite)
- **i18n**: react-i18next

### Backend
- **Runtime**: Bun
- **Framework**: Fastify
- **Authentication**: Better Auth
- **Database**: PostgreSQL (Docker)
- **OAuth**: Apple, Google, GitHub

## Prerequisites

- [Node.js](https://nodejs.org/) 20+ or [Bun](https://bun.sh/)
- [pnpm](https://pnpm.io/) 9+
- [Docker](https://www.docker.com/) and Docker Compose
- Expo CLI (installed via dependencies)

## Quick Start

### 1. Install pnpm (if not installed)

```bash
npm install -g pnpm
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Start PostgreSQL

```bash
docker-compose up -d postgres
```

Verify PostgreSQL is running:
```bash
docker ps
```

### 4. Configure environment variables

Copy and update the root `.env` file with your OAuth credentials:

```bash
# Already created, update with your values:
# - GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET
# - GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET  
# - APPLE_CLIENT_ID and APPLE_CLIENT_SECRET
```

### 5. Generate Better Auth database schema

```bash
cd apps/backend
pnpm run generate:auth
```

This creates the necessary authentication tables in PostgreSQL.

### 6. Start the backend server

```bash
# From project root
pnpm run dev:backend

# Or from apps/backend
cd apps/backend
pnpm run dev
```

Backend will be available at `http://localhost:4000`.

### 7. Start the mobile app

In a new terminal:

```bash
# From project root
pnpm run dev

# Or from apps/mobile
cd apps/mobile
pnpm run dev
```

Choose your platform:
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Press `w` for web

## OAuth Setup

### GitHub OAuth App

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Create a new OAuth App
3. Set **Authorization callback URL** to:
   - Dev: `http://localhost:4000/api/auth/callback/github`
   - Prod: `https://your-domain.com/api/auth/callback/github`
4. Copy **Client ID** and **Client Secret** to `.env`

### Google OAuth 2.0

1. Go to [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
2. Create OAuth 2.0 Client ID
3. Set **Authorized redirect URIs** to:
   - Dev: `http://localhost:4000/api/auth/callback/google`
   - Prod: `https://your-domain.com/api/auth/callback/google`
4. Copy **Client ID** and **Client Secret** to `.env`

### Apple Sign In

1. Go to [Apple Developer Portal](https://developer.apple.com/account/resources/identifiers/list)
2. Create a Services ID
3. Configure **Sign in with Apple**
4. Set **Return URL** to:
   - Dev: `http://localhost:4000/api/auth/callback/apple`
   - Prod: `https://your-domain.com/api/auth/callback/apple`
5. Generate a **Client Secret** following [Apple's guide](https://developer.apple.com/documentation/sign_in_with_apple/generate_and_validate_tokens)
6. Copy **Service ID** and **Client Secret** to `.env`

## Available Scripts

### Root Commands

```bash
pnpm run dev              # Start mobile app only
pnpm run dev:backend      # Start backend only
pnpm run dev:all          # Start both backend and mobile
pnpm run lint             # Lint all packages
pnpm run clean            # Clean all node_modules
```

### Mobile App Commands

```bash
cd apps/mobile
pnpm run dev              # Start Expo dev server
pnpm run ios              # Start on iOS
pnpm run android          # Start on Android
pnpm run web              # Start on web
pnpm run lint             # Biome linting
```

### Backend Commands

```bash
cd apps/backend
pnpm run dev              # Start with Bun (watch mode)
pnpm run start            # Start production server
pnpm run generate:auth    # Generate Better Auth schema
pnpm run lint             # TypeScript check
```

## Database Management

### PostgreSQL (Docker)

```bash
# Start PostgreSQL
docker-compose up -d postgres

# Stop PostgreSQL
docker-compose down

# View logs
docker-compose logs -f postgres

# Access PostgreSQL CLI
docker exec -it lexoria-postgres psql -U lexoria -d lexoria_auth
```

### TinyBase (Mobile Local Storage)

TinyBase stores all app data locally:
- **Web**: IndexedDB
- **iOS/Android**: Expo SQLite

Data is scoped by user ID from Better Auth. To clear local data:
- Web: Clear browser storage
- Native: Clear app data or reinstall

## Migration from Clerk

This project was migrated from Clerk to Better Auth. Key changes:

- ✅ No email verification required
- ✅ OAuth providers remain the same (Apple, Google, GitHub)
- ✅ User data starts fresh (no existing users to migrate)
- ✅ Local TinyBase data remains but is scoped to new Better Auth user IDs
- ❌ Password reset via email removed (no email service)
- ❌ Email verification flow removed

## Troubleshooting

### Backend won't start

**Error**: `Cannot connect to PostgreSQL`
- Ensure Docker is running: `docker ps`
- Start PostgreSQL: `docker-compose up -d postgres`
- Check logs: `docker-compose logs postgres`

### Database schema not created

```bash
cd apps/backend
pnpm run generate:auth
```

### OAuth not working

1. Verify OAuth credentials in `.env` are correct
2. Check callback URLs match exactly (including protocol)
3. Ensure backend is running on `http://localhost:4000`
4. Check browser/Expo console for errors

### Mobile app can't connect to backend

- Ensure backend is running: `http://localhost:4000/health` should return `{"status":"ok"}`
- Check `EXPO_PUBLIC_BACKEND_URL` in `apps/mobile/.env`
- For iOS simulator/Android emulator, use `localhost`
- For physical devices, use your computer's IP address

## Production Deployment

### Backend

1. Deploy PostgreSQL (e.g., Railway, Render, Neon)
2. Update `DATABASE_URL` in production environment
3. Set `BETTER_AUTH_URL` to your production domain
4. Update OAuth callback URLs to production domain
5. Generate secure `BETTER_AUTH_SECRET`
6. Deploy Fastify app (supports Docker, Node.js, or Bun)

### Mobile App

1. Update `EXPO_PUBLIC_BACKEND_URL` in build config
2. Build with EAS Build or locally
3. Submit to App Store / Play Store

## License

Private project - All rights reserved
