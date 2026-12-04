# SkillTrail Project Plan

## Goal

Build SkillTrail as a full-stack learning and project-management application:

- Public homepage for visitors, implemented with React and Vite JavaScript.
- Private dashboard for authenticated users.
- Node.js and Express modular monolith API.
- PostgreSQL persistence through Prisma.
- Server-side sessions, Argon2id password hashing, Zod validation, CSRF protection, and ownership authorization.

## Scaffold Root

Create the application in `skilltrail/skilltrail/` at the workspace root.

## Technical Stack

- Frontend: React, Vite, JavaScript, React Router.
- Backend: Node.js, Express, modular monolith structure.
- Database: PostgreSQL with Prisma ORM.
- Authentication: server-side sessions stored by the server, Argon2id password hashing.
- Validation: Zod for all request boundaries and configuration data.
- Security: HTTP-only secure session cookies, CSRF tokens, secure headers, login/logout/rate-limit controls, and ownership checks.
- Testing: Vitest or Node test runner for backend unit/integration tests; React Testing Library and Playwright for frontend flows where practical.

## Repository Structure

```text
skilltrail/skilltrail/
  client/
    src/
      app/
      components/
      features/
        auth/
        overview/
        roadmaps/
        skills/
        projects/
        tasks/
        notes/
        analytics/
        profile/
      hooks/
      lib/
      routes/
    public/
  server/
    src/
      config/
      modules/
        auth/
        users/
        roadmaps/
        skills/
        projects/
        tasks/
        notes/
        analytics/
      middleware/
      db/
      routes/
      utils/
    prisma/
      schema.prisma
      migrations/
  .env.example
  package.json
```

Use workspace or package scripts for running the client and server together and separately.

## Data Model

Implement the initial relational domain with these entities:

- `User`: id, name, email, password hash, timestamps, profile fields.
- `Roadmap`: owned by a user; title, description, status, ordering, timestamps.
- `RoadmapStep`: roadmap, title, description, status, ordering, timestamps.
- `Skill`: owned by a user; name, category, level, target level, timestamps.
- `Project`: owned by a user; title, description, status, target date, timestamps.
- `Task`: owned by a user and optionally linked to a roadmap, skill, or project; title, description, status, priority, due date, timestamps.
- `Note`: owned by a user and optionally linked to a roadmap, project, skill, or task; title, content, timestamps.

Add indexes for owner foreign keys, status, due dates, and frequently filtered timestamps. Use cascading or explicit service-level deletion rules that prevent orphaned records.

## Public Homepage

Create a public, scrollable homepage at `/` with:

- Responsive navigation and sign-in call to action.
- Hero introducing learning progress, roadmaps, and project management.
- Feature overview for roadmaps, skills, projects, tasks, notes, and analytics.
- Product workflow preview.
- Authentication entry section or call to action.
- Responsive footer.

The homepage is public and must not require session state. Preserve a clear transition to `/login` and `/register`.

## Authentication and Session Requirements

- Provide register, login, current-session, and logout flows.
- Hash passwords with Argon2id and never store or log plaintext passwords.
- Store sessions server-side and expose the session through an HTTP-only cookie.
- Create a new session after login and rotate/revoke sessions after logout or password changes.
- Apply Zod schemas to registration, login, profile update, and every mutation payload.
- Reject invalid sessions and unauthenticated protected requests consistently.
- Apply CSRF protection to state-changing session-authenticated requests.
- Use generic login failures to reduce account enumeration.
- Apply basic abuse controls such as login attempt limits or rate limiting.

## Authorization and Privacy

- Add authenticated ownership checks to every protected module and mutation.
- Scope database reads and writes to `req.session.userId`.
- Return not-found or forbidden consistently; never expose another user's records through list, detail, update, or delete endpoints.
- Include server-side authorization in service methods, not only in route middleware.
- Protect every dashboard route and API resource behind authentication.

## Private Dashboard

Build protected dashboard routes for:

- `/dashboard` or `/dashboard/overview`: summary metrics, recent tasks, active roadmaps, and activity.
- `/dashboard/roadmaps`: roadmap list, detail/editor, steps, status, and ordering.
- `/dashboard/skills`: skill list and skill detail/editor with level and category tracking.
- `/dashboard/projects`: project list and project detail/editor with status and target date.
- `/dashboard/tasks`: task list, filters, create/edit, status, priority, and due date controls.
- `/dashboard/notes`: note list and create/edit/detail flows, including optional linked entities.
- `/dashboard/analytics`: derived progress, status, due-date, and learning/project metrics.
- `/dashboard/profile`: profile details and password/session management.

Use a responsive sidebar or navigation pattern on desktop and a compact accessible pattern on mobile. Add loading, empty, validation, unauthorized, and server-error states.

## API Surface

Implement REST endpoints in modular feature routers:

- `auth`: register, login, logout, current user.
- `users/profile`: read and update the authenticated profile.
- `roadmaps`: CRUD plus ordered roadmap steps.
- `skills`: CRUD.
- `projects`: CRUD.
- `tasks`: CRUD and status/priority filtering.
- `notes`: CRUD and optional entity-link filtering.
- `analytics`: aggregate endpoints scoped to the authenticated user.

Use consistent JSON success/error shapes, status codes, pagination or cursoring for long lists, and server-side ordering/filter validation.

## Validation and Error Handling

- Define Zod schemas in each module or shared schema layer.
- Validate bodies, query parameters, route parameters, and environment configuration.
- Reject unknown fields where appropriate.
- Centralize HTTP errors and Express error responses.
- Do not leak stack traces or implementation details in production responses.
- Log server and security events without passwords or sensitive payloads.

## Frontend Integration

- Use one API client with credentialed requests and CSRF token handling.
- Protect dashboard routes with an authentication-aware route guard.
- Use consistent loading, optimistic or refresh behavior, and mutation error handling.
- Keep module APIs and UI components typed or structured enough for maintainable JavaScript development.
- Implement accessible forms, navigation, dialogs, and status feedback.

## Implementation Phases

1. Scaffold the Vite React client and Express modular monolith server in `skilltrail/skilltrail/`.
2. Configure Prisma, PostgreSQL, environment validation, migrations, and seed data only if needed for development.
3. Implement sessions, Argon2id authentication, CSRF protection, ownership middleware, and profile APIs.
4. Implement roadmap, skill, project, task, and note modules with Zod and authorized Prisma queries.
5. Implement analytics aggregation and public homepage.
6. Implement protected dashboard routes and state flows.
7. Add security hardening, responsive states, tests, and final verification.

## Verification and Acceptance

- Client and server start independently and through the documented package scripts.
- Prisma migrations apply cleanly to PostgreSQL.
- Anonymous users cannot access dashboard pages or protected APIs.
- Registration/login/logout/session rotation behave as specified.
- Passwords are Argon2id hashes and never persisted as plaintext.
- CSRF-protected mutations reject missing or invalid tokens.
- Users cannot list, read, update, or delete another user's records.
- Zod rejects malformed or invalid request data.
- Homepage, all eight dashboard views, loading/empty/error states, and responsive layouts work on desktop and mobile.
- API and UI tests cover authentication, ownership boundaries, core CRUD flows, and at least the primary analytics/dashboard calculations.

## Scaffold Handoff Scope

This plan authorizes scaffold and implementation planning only. The handoff should create:

- Application folder structure under `skilltrail/skilltrail/`.
- Package manifests and environment templates.
- React/Vite entry points and route shells.
- Express entry point, modular folder boundaries, middleware, and route placeholders.
- Prisma schema and initial migration-ready model definitions.

Do not implement domain business logic or create feature-specific UI outside this approved plan during scaffold. Development should proceed in implementation phases after the scaffold is reviewed.
