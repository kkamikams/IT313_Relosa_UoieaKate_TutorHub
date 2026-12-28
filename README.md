# TutorHub

TutorHub is a mobile app where students sign in, find peer tutoring sessions, book them, check in at the room, and set reminders.

Built for IT313 (Mobile Programming), USTP CDO Campus, by Relosa, Uoiea Kate D., IT3R2.

## Screenshots

| Sessions | Session Details | Booking with conflict | My Bookings |
|---|---|---|---|
| ![Sessions](docs/sessions.png) | ![Details](docs/details.png) | ![Booking with conflict](docs/book-conflict.png) | ![My Bookings](docs/bookings.png) |

## Features (from the student's point of view)

- Register, log in and log out. The session survives closing and reopening the app.
- Search sessions by subject or tutor, and filter by category. The search and the filter are remembered after a restart.
- Book a session with a short form (student ID and topic). Each field shows its own error message.
- See a **Booked** badge on a session card and a badge with the number of bookings on the My Bookings tab.
- Cancel a booking after a confirmation.
- Check in when you are within 200 meters of the room.
- Set a reminder notification for a session.
- Choose a profile photo from the library or take one with the camera.
- Get a **schedule conflict** warning when a session overlaps one you already booked.
- My Bookings grouped by day (my own enhancement).

## Tools and what each one does

| Tool | What it does in TutorHub |
|---|---|
| Expo + TypeScript (strict mode) | The app and its tooling |
| React Navigation 7 | Root native stack, bottom tabs, and the booking modal |
| Zustand (with `persist`) | The search/category filter and the profile photo address, kept after restart |
| TanStack Query | Loads sessions and bookings, loading and error states, booking and cancel mutations |
| Supabase | Postgres database and Auth, with Row Level Security |
| AsyncStorage | Stores the Supabase session and the persisted Zustand stores |
| expo-image-picker | Profile photo from the library and the camera |
| expo-location | Reads the position for the 200 m check-in |
| expo-notifications | The local reminder notification |
| Jest + React Native Testing Library | Unit, component and screen tests |
| EAS Build | The installable Android preview APK |

I used React Navigation (not Expo Router) for the whole app.

## Navigation structure and route params

```
RootNavigator
 ├─ Splash                  (while the session loads and the stores are restored)
 ├─ Auth stack              (signed out)
 │    ├─ Login
 │    └─ Register
 └─ App stack               (signed in)
      ├─ Tabs
      │    ├─ Sessions
      │    ├─ My Bookings   (badge = number of bookings, hidden at zero)
      │    └─ Profile
      ├─ SessionDetails { sessionId: number }
      └─ BookSession    { sessionId: number }   (modal)
```

Only the session id is passed in route params. A whole session object is never passed. The navigator switches between the Auth stack and the App stack by itself when the session changes.

## Where each kind of state lives, and why

| State | Where | Why |
|---|---|---|
| Search text and selected category | Zustand store, persisted | It is UI state that many components read, and I want it kept after a restart |
| Profile photo address | Zustand store, persisted | Same reason |
| Sessions and bookings | TanStack Query | It is server state: it needs loading, error, caching and refetching |
| Signed-in session and loading flag | AuthContext | The whole app and the navigator need it |
| Form inputs and form messages | Local component state | Only that one screen uses them |

## Folder structure

- `App.tsx`: providers and the root navigator only
- `src/components`: presentational UI (props in, UI out)
- `src/screens`: screens only render
- `src/navigation`: root navigator, stacks, tabs and the typed param lists
- `src/services`: talk to Supabase and throw on error
- `src/hooks`: wrap services with TanStack Query
- `src/store`: Zustand stores
- `src/context`: AuthContext
- `src/utils`: pure functions (filter, conflict, distance, validators, grouping)
- `src/types`: shared types
- `src/__tests__`: tests
- `supabase/schema.sql`: tables, policies and starter data

## Schedule conflict rule

Two sessions conflict when they are on the same day and their times overlap: one starts before the other ends, and ends after the other starts. Sessions that only touch, such as 13:00-14:30 and 14:30-16:00, do not conflict.

`hasConflict(candidate, bookedSessions)` is a pure function that returns the first conflicting session or `null`. The booking form shows a warning that names the other session and its time, and the button changes to **Book anyway**. On the Sessions list, conflicting sessions get a small **Conflict** label.

## My own enhancement

**My Bookings grouped by day.** My Bookings is a `SectionList` with one section per weekday, in weekday order (Monday to Saturday), and sessions sorted by start time inside each day. A student can see their week at a glance instead of one long list. The grouping is a pure function, `groupByDay`.

## How to run the app

```bash
npm install
cp .env.example .env
npx expo start
```

Open `.env` and put in your own Supabase values (the project URL and the public key). Only the public key goes in the app, never the service role key. Then run the SQL in `supabase/schema.sql` in the Supabase SQL Editor to create the tables, the policies and the starter data. In Supabase Auth settings, turn off "Confirm email" so test accounts can sign in right away.

After changing `.env`, restart with `npx expo start -c`.

**Demo account:** `relosakate@gmail.com` / `demoAcc123*` 

## How to run the tests

```bash
npm test
npx tsc --noEmit
```

There are 22 tests in 6 files: unit tests for `filterSessions`, `hasConflict`, `distanceM` and the validators; component tests for `SessionCard`; and screen tests for `SessionsScreen` with a mocked service (it shows data, then an error with Retry). The type check reports no errors.

## Debugging story

**The problem:** one test, the `SessionsScreen` screen test, failed while every other test passed.

**1. Reproduce.** I ran `npm test`. Five test suites passed, but `SessionsScreen.test.tsx` failed. The first time, it failed before any test ran, with `Cannot find module`. After I fixed that, it failed again with `Exceeded timeout of 5000 ms for a test` on the first test.

**2. Locate.** The terminal output showed a stack trace. For the first failure, it pointed at line 8 of `SessionsScreen.test.tsx`, which was the `jest.mock` line that required `@react-native-async-storage/async-storage/jest/async-storage-mock`. The trace continued through `src/store/useFilterStore.ts`, so the screen imports the filter store, and the store imports AsyncStorage because of the Zustand `persist` middleware. For the second failure, the message named the first `it(...)` block, and the suite took about 51 seconds, so I knew the test was just slow, not wrong.

**3. Explain.** In Jest there is no real device storage, so AsyncStorage has to be mocked. The mock file path that I tried did not exist in the version I had installed, so Jest could not load it. For the timeout, the first render of the screen loads a lot of modules, and on my computer that takes longer than Jest's default limit of 5 seconds per test. The second test passed only because the modules were already loaded.

**4. Fix.** I replaced the missing mock path with a small hand-written mock of AsyncStorage (`getItem`, `setItem`, `removeItem`). For the timeout, I added `jest.setTimeout(60000)`, gave `findByText` a longer `timeout`, and set `gcTime: 0` on the test `QueryClient` so no timers are left open. I checked the fix by running `npm test` again: all 6 test suites and 22 tests passed.

**Another problem I hit:** the editor showed red errors on `describe`, `it` and `expect` in every test file, and they came back after restarting the TypeScript server. The cause was that TypeScript 6 no longer loads `@types/*` packages automatically. I fixed it by adding `"types": ["jest", "node"]` to `tsconfig.json`, and the errors stayed away.

## Preview build

Android APK (EAS preview build): (https://expo.dev/accounts/kamikkams/projects/tutorhub/builds/ae02628e-2264-4455-8e15-b8e4167c5620)

The build uses the `preview` profile in `eas.json`, which builds an APK that installs directly on an Android phone and runs without a development server.