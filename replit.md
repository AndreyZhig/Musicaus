# Music Guessing Game (HITSTER-Inspired)

## Overview

A multiplayer music guessing party game where players compete to correctly identify the year, title, and artist of Russian songs. Inspired by HITSTER's card-based mechanics and Kahoot's engagement patterns, this web application provides an energetic, mobile-first experience optimized for party gameplay.

Players take turns listening to song clips and submitting guesses. Points are awarded based on accuracy: the closest year guess earns 1 point, while correctly identifying all three attributes (year, title, and artist) earns 3 points. The game progresses through multiple rounds with a final scoreboard determining the winner.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management and caching

**UI Component System:**
- shadcn/ui component library with Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Custom theme supporting both light and dark modes via CSS variables
- Mobile-first responsive design with emphasis on touch-friendly interfaces

**Design Philosophy:**
- Reference-based approach drawing from HITSTER's vibrant aesthetics
- Typography: Montserrat (primary, bold geometric) and Inter (supporting UI text) via Google Fonts
- Russian market optimization with excellent Cyrillic support
- Touch-optimized with minimum 12-unit height for interactive elements
- Card-based layouts with generous rounded corners (rounded-xl, rounded-3xl)

**State Management:**
- Local component state with React hooks (useState, useEffect, useRef)
- Server state cached and synchronized via React Query
- Game flow managed through state machines (welcome → setup → playing → finished)
- No global state management library (Redux/Zustand) - intentionally kept simple

### Backend Architecture

**Server Framework:**
- Express.js for HTTP server and API routing
- TypeScript for type safety across the full stack
- Custom middleware for request logging and JSON parsing

**API Design:**
- RESTful endpoints under `/api` prefix
- GET `/api/songs/random?count=5` - Fetches random songs for gameplay
- GET `/api/songs` - Retrieves all available songs
- POST `/api/guess/submit` - Submits player guesses and calculates scores
- JSON request/response format with Zod schema validation

**Development Server:**
- Vite middleware integration for HMR during development
- Custom error overlay via @replit/vite-plugin-runtime-error-modal
- Production build outputs to `dist/public` for static serving

### Data Storage Solutions

**Current Implementation:**
- In-memory storage using Map data structures (MemStorage class)
- Pre-seeded with Russian song catalog including Кино, ДДТ, Любэ, Mikhail Krug
- IStorage interface defines contract for future database implementations

**Database Preparation:**
- Drizzle ORM configured for PostgreSQL migration
- Schema defined in `shared/schema.ts` with songs table structure
- Connection ready for @neondatabase/serverless driver
- Migration scripts configured via drizzle-kit

**Schema Structure:**
```typescript
songs table:
- id: varchar (UUID primary key)
- title: text (not null)
- artist: text (not null)
- year: integer (not null)
- audioUrl: text (nullable for future audio integration)
```

### Game Logic & Scoring

**Scoring Algorithm:**
- Year difference calculation: `Math.abs(guessedYear - actualYear)`
- Points awarded:
  - Perfect match (all attributes correct): 3 points
  - Closest year guess among all players: 1 point
  - Incorrect guesses: 0 points
- Ties resolved by awarding points to all tied players

**Game Flow:**
1. Welcome screen with hero image and game introduction
2. Player setup: 2-8 players with shuffle functionality
3. Multi-round gameplay with turn-based guessing
4. Round results showing each player's accuracy
5. Final results with winner celebration and scoreboard

### External Dependencies

**UI Component Libraries:**
- @radix-ui/* family (accordion, alert-dialog, avatar, checkbox, dialog, dropdown-menu, etc.)
- Provides accessible, unstyled primitives for complex components
- All styled via Tailwind with custom theme tokens

**Utility Libraries:**
- class-variance-authority: Type-safe variant management for components
- clsx & tailwind-merge: Conditional class name composition
- date-fns: Date manipulation and formatting
- lucide-react: Icon system with React components
- embla-carousel-react: Touch-friendly carousel implementation

**Form Management:**
- react-hook-form: Form state and validation
- @hookform/resolvers: Zod schema integration for type-safe validation
- drizzle-zod: Auto-generates Zod schemas from Drizzle database schema

**Development Tools:**
- @replit/vite-plugin-runtime-error-modal: Enhanced error overlays
- @replit/vite-plugin-cartographer: Development tooling
- tsx: TypeScript execution for development server
- esbuild: Fast production bundling

**Data Validation:**
- Zod: Runtime type validation for API requests/responses
- Validates guess submissions (year range 1900-2025, optional title/artist)

**Future Integration Points:**
- Spotify API: Real audio playback via audioUrl field
- WebSockets/Server-Sent Events: Real-time multiplayer synchronization
- PostgreSQL (via Neon): Persistent song library and game history
- Session management: connect-pg-simple configured for PostgreSQL sessions