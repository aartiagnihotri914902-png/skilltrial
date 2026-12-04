# SkillTrail Integration Plan

## Backend
- Project folder: `server/`
- Run: `npm run server`
- Port: `3001`
- Health endpoint: `/api/health`
- Build: no build step; Node.js ESM

## Frontend
- Project folder: `client/`
- Build: `npm run build`
- Dev: `npm run dev`
- API seam: `client/src/mockApi.js` and future `client/src/api/index.js`
- Mock dataset files to replace/remove: `client/src/mockApi.js`
- Live wiring should repoint the one API seam, not rewrite dashboard call sites.

## API routes
- Auth: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`
- Profile: `GET/PATCH /api/users/profile`
- Roadmaps: `GET/POST /api/roadmaps`, `GET/PATCH/DELETE /api/roadmaps/:id`, ordered roadmap steps under `/api/roadmaps/:id/steps`
- Skills: `GET/POST /api/skills`, `GET/PATCH/DELETE /api/skills/:id`
- Projects: `GET/POST /api/projects`, `GET/PATCH/DELETE /api/projects/:id`
- Tasks: `GET/POST /api/tasks`, `GET/PATCH/DELETE /api/tasks/:id`, filters by status and priority
- Notes: `GET/POST /api/notes`, `GET/PATCH/DELETE /api/notes/:id`, optional linked entity filters
- Analytics: `GET /api/analytics/summary`

## Database
- PostgreSQL through Prisma
- Schema: `server/prisma/schema.prisma`
- Migration directory: `server/prisma/migrations/`
- Connection: `DATABASE_URL`
- Explicitly require NO seed data.

## Shared types
- Establish a shared package only during implementation integration.
- Typed client imports should use a local `@app/shared` alias once backend types are generated.

## Services
- Essential: auth, users, roadmaps, skills, projects, tasks, notes, analytics
- Enhancement: public team materials and nonessential integrations
