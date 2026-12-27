# TutorHub
TutorHub is a mobile app where students sign in, find peer tutoring sessions,
book them, check in at the room, and set reminders.
## Folder structure
- `App.tsx` – providers and the root navigator only
- `src/components` – presentational UI (props in, UI out)
- `src/screens` – screens only render
- `src/navigation` – root navigator, stacks, tabs, param lists
- `src/services` – talk to Supabase and throw on error
- `src/hooks` – wrap services with TanStack Query
- `src/store` – Zustand stores
- `src/context` – AuthContext
- `src/utils` – pure functions (filter, conflict, distance, validators)
- `src/types` – shared types
- `src/__tests__` – tests
- `supabase/schema.sql` – tables, policies, starter data
