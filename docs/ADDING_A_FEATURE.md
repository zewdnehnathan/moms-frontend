# Adding a feature (clean architecture)

This app follows **clean architecture** with a **feature slice** inside each layer. Dependencies point **inward**: presentation and infrastructure depend on application and domain; domain depends on nothing inside the app.

Use the **reconnaissance** feature as the reference implementation.

## Layer overview

| Layer | Responsibility | Path pattern |
|--------|----------------|--------------|
| **Domain** | Entities (types), repository **ports** (interfaces + `InjectionToken`) | `src/app/domain/entities/<feature>/`, `src/app/domain/repositories/<feature>/` |
| **Application** | Use cases (orchestration, one class per action) | `src/app/application/features/<feature>/` |
| **Infrastructure** | Adapters implementing domain ports (HTTP, in-memory, etc.) | `src/app/infrastructure/repositories/<feature>/` |
| **Presentation** | Angular pages/components, templates, styles | `src/app/presentation/pages/<feature>/` |

Cross-cutting pieces:

- **Routing**: `src/app/app.routes.ts`
- **DI wiring**: `src/app/infrastructure/infrastructure.providers.ts` (registered in `app.config.ts`)
- **Sidebar / MOMS menu**: `src/app/presentation/config/moms-menu.registry.ts`

### Dependency direction

```mermaid
flowchart TB
  subgraph presentation [Presentation]
    Pages[Pages / components]
  end
  subgraph application [Application]
    UC[Use cases]
  end
  subgraph domain [Domain]
    Entities[Entities]
    Ports[Repository interfaces]
  end
  subgraph infrastructure [Infrastructure]
    Adapters[Repository implementations]
  end
  Pages --> UC
  UC --> Ports
  UC --> Entities
  Adapters --> Ports
  Adapters --> Entities
```

- **Use cases** inject the repository **port** via `InjectionToken`, not a concrete class.
- **Pages** inject use cases; they do not inject infrastructure repositories directly.

## Path aliases

Imports use TypeScript paths (see `tsconfig.json`):

| Alias | Maps to |
|--------|---------|
| `@domain/*` | `src/app/domain/*` |
| `@application/*` | `src/app/application/*` |
| `@infrastructure/*` | `src/app/infrastructure/*` |
| `@presentation/*` | `src/app/presentation/*` |

Prefer these over long relative paths.

---

## Step-by-step: add a feature

### 1. Domain — entities

Create models under the feature folder:

`src/app/domain/entities/<feature>/<feature>.model.ts`

- Export TypeScript types / interfaces that describe your data and workflow.
- No Angular imports; keep it plain TypeScript.

### 2. Domain — repository port

Define the **port** (interface + token):

`src/app/domain/repositories/<feature>/<something>.repository.ts`

- Import entity types from `@domain/entities/<feature>/...`.
- Declare an interface with methods that return `Observable<...>` (or whatever your app standard is).
- Export an `InjectionToken` for the interface, e.g. `FEATURE_X_REPOSITORY`.

Example pattern (see `reconnaissance-license.repository.ts`).

### 3. Application — use cases

One use case class per user-facing action:

`src/app/application/features/<feature>/<verb>-<feature>.use-case.ts`

- `@Injectable({ providedIn: 'root' })`.
- Inject the repository port with `@Inject(YOUR_REPOSITORY_TOKEN)`.
- Expose an `execute(...)` method that delegates to the port.
- Import only from `@domain/...`.

Small features may use a single use case file at `application/features/` (e.g. `get-app-title.use-case.ts`) without a subfolder.

### 4. Infrastructure — adapter

Implement the port:

`src/app/infrastructure/repositories/<feature>/<implementation>.repository.ts`

- `@Injectable()` (provided via `infrastructure.providers.ts`, not necessarily `providedIn: 'root'`).
- `implements` your domain repository interface.
- May use `HttpClient`, in-memory state, etc.

### 5. Register the adapter

In `src/app/infrastructure/infrastructure.providers.ts`, add:

```ts
{
  provide: YOUR_REPOSITORY_TOKEN,
  useClass: YourConcreteRepository,
},
```

### 6. Presentation — pages

Under `src/app/presentation/pages/<feature>/`:

- `*.page.ts` — `inject()` use cases; keep UI logic here; avoid business rules that belong in domain/use cases.
- `*.page.html`, `*.page.scss` — templates and styles.

Follow existing naming (e.g. `something.page.ts`).

### 7. Routes

In `src/app/app.routes.ts`, add lazy-loaded children under the main layout (same level as home and other features):

```ts
{
  path: 'your-feature/some-path',
  loadComponent: () =>
    import('./presentation/pages/your-feature/your.page').then((m) => m.YourPage),
},
```

Order matters: **specific paths before** the catch-all `ops/:refSlug` route if you use it.

### 8. Sidebar — dedicated routes (optional)

By default, MOMS menu items navigate to `/ops/<slug>` (placeholder page). For real pages, map the **MOMS requirement ref** to route segments in `moms-menu.registry.ts`:

1. Add an entry to `DEDICATED_ROUTES`:

   ```ts
   const DEDICATED_ROUTES: Partial<Record<string, string[]>> = {
     '3.2.1': ['reconnaissance', 'application'],
     // 'X.Y.Z': ['your-feature', 'some-segment'],
   };
   ```

2. The menu already sets `item.route` from this map and uses `[routerLink]="item.route ?? ['/ops', item.slug]"`.
3. `menuSlugForRouterPath()` keeps the correct group open and link active for both `/ops/...` and dedicated paths.

If your feature is new in the MOMS list, add the group/items in the `RAW` array in the same file (requirement ref + title).

---

## Checklist

- [ ] Entities under `domain/entities/<feature>/`
- [ ] Repository interface + `InjectionToken` under `domain/repositories/<feature>/`
- [ ] Use cases under `application/features/<feature>/`
- [ ] Adapter under `infrastructure/repositories/<feature>/`
- [ ] Provider entry in `infrastructure.providers.ts`
- [ ] Pages under `presentation/pages/<feature>/`
- [ ] Routes in `app.routes.ts`
- [ ] If using sidebar: `DEDICATED_ROUTES` (and `RAW` if new menu entries)
- [ ] Run `ng build` before opening a PR

---

## Testing ideas

- Unit-test use cases with a fake repository implementing the domain port.
- Test adapters with `HttpClientTestingModule` when using HTTP.

---

## Reference files (reconnaissance)

| Concern | File |
|---------|------|
| Entity | `domain/entities/reconnaissance/reconnaissance-license.model.ts` |
| Port | `domain/repositories/reconnaissance/reconnaissance-license.repository.ts` |
| Use cases | `application/features/reconnaissance/*.use-case.ts` |
| Adapter | `infrastructure/repositories/reconnaissance/dummy-reconnaissance-license.repository.ts` |
| Pages | `presentation/pages/reconnaissance/*` |
| Routes + menu | `app.routes.ts`, `moms-menu.registry.ts` |

Following this structure keeps features **consistent**, **testable**, and easy to swap infrastructure (e.g. dummy → real API) without touching use cases or UI.
