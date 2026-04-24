# 🎓 Smart Student Course Portal — Angular 18

A production-grade, modular Angular application demonstrating senior-level architecture,
state management with RxJS, lazy-loaded feature modules, and a modern dark SaaS UI.

---

## 🚀 Getting Started

```bash
npm install
npm start
# open http://localhost:4200
```

Build:
```bash
npm run build
```

---

## 🏗️ Project Structure

```
src/app/
├── core/                          # Singletons (services, models, guards)
│   ├── core.module.ts             # Imported once in AppModule
│   ├── models/
│   │   ├── course.model.ts        # Type definitions
│   │   └── mock-data.ts           # Seed data
│   └── services/
│       ├── course-state.service.ts        # Centralized RxJS store
│       └── progress-simulator.service.ts  # Live progress simulation
│
├── shared/                        # Reusable across features
│   ├── shared.module.ts
│   ├── components/
│   │   └── course-card.component.ts
│   └── pipes/
│       ├── course-search.pipe.ts          # Search filter pipe
│       └── course-sort.pipe.ts            # Multi-key sorting pipe
│
├── features/                      # Lazy-loaded feature modules
│   ├── dashboard/                 # Analytics + recommendations
│   ├── courses/                   # Catalog with smart search
│   └── profile/                   # User + enrollments
│
├── app.component.ts               # Shell with sidebar nav
├── app-routing.module.ts          # Lazy routes
└── app.module.ts                  # Root module
```

---

## 🧠 Architecture Flow

### 1. **Module Boundaries**
- **CoreModule** — singleton services (`CourseStateService`, `ProgressSimulatorService`).
  Guarded against double-import via constructor check.
- **SharedModule** — re-exports `CommonModule`, `FormsModule`, custom pipes,
  and reusable `CourseCardComponent`.
- **Feature modules** — each has its own routing module, only depends on `SharedModule`.

### 2. **Lazy Loading**
All three features are lazy-loaded via `loadChildren`, keeping the initial
bundle minimal. Route definitions use `redirectTo: 'dashboard'` as default.

```ts
{ path: 'dashboard', loadChildren: () => import('./features/dashboard/...') }
```

### 3. **State Management — `CourseStateService`**
A `BehaviorSubject`-based reactive store (NgRx-style without the boilerplate):

- **Selectors:** `courses$`, `enrolled$`, `enrolledCourses$`, `stats$`, `profile$`
- **Mutations:** `enroll()`, `unenroll()`, `updateProgress()`
- **Persistence:** writes enrollments to `localStorage` automatically.
- **Recommender:** `getRecommendations()` — content-based scoring across
  tag and category overlap with currently enrolled courses.

All components subscribe via `async` pipe — no manual unsubscribes, no leaks.

### 4. **Reactive Patterns**
- `combineLatest` joins courses + enrollments into derived views.
- `Subject` + `debounceTime(220)` powers the smart search in `CoursesComponent`.
- `interval(3500)` in `ProgressSimulatorService` fakes live progress updates.

---

## 💡 Innovation Features

| # | Feature | Where |
|---|---------|-------|
| 1 | **Real-time progress simulation** | `progress-simulator.service.ts` — bumps progress every 3.5s |
| 2 | **Debounced smart search (RxJS)** | `courses.component.ts` — `Subject + debounceTime` |
| 3 | **Recommendation engine** | `course-state.service.ts → getRecommendations()` — tag/category content-based scoring |
| 4 | **localStorage persistence** | enrollments survive page reloads |
| 5 | **Animated progress bars** | shimmer + cubic-bezier `width` transitions |
| 6 | **Analytics dashboard** | live-updating stat cards driven by `stats$` selector |
| 7 | **Custom pipes** | `courseSearch` + `courseSort` compose in template via pipe chain |

---

## 🎨 Design System

- Dark, premium SaaS aesthetic — not generic Material.
- Custom design tokens in `src/styles.scss` (colors, gradients, radii, shadows, fonts).
- Typography pair: **Space Grotesk** (display) + **Inter** (body).
- Gradient brand: indigo → violet, accent: teal.
- Micro-interactions: hover lift, glow pulse, shimmer on progress bars, gradient text.

---

## 📦 Tech

- Angular 18.2 (NgModules pattern as required)
- RxJS 7.8
- TypeScript 5.5 (strict mode)
- SCSS with custom design tokens
- Zero external UI libraries — all components hand-built

---

## 🔌 Extending

- **Swap mock data → real API:** replace `MOCK_COURSES` with an `HttpClient` call inside `CourseStateService`.
- **Add NgRx:** the BehaviorSubject store maps 1:1 to NgRx actions/reducers/selectors.
- **Role-based UI:** add a `RoleGuard` in `core/guards/` and check `profile$.role`.
- **Auth:** add `auth.service.ts` + `AuthGuard` and protect feature routes via `canActivate`.
