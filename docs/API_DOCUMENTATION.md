# API Documentation

Base URL: `/api`. All protected routes require `Authorization: Bearer <token>`.

## Authentication
- `POST /auth/register` — `{ name, email, password }`
- `POST /auth/login` — `{ email, password }`
- `GET /auth/me` — current authenticated user

## Workspace
- `GET /health` — health check
- `GET /dashboard` — role-aware metrics and recent tickets
- `GET /categories` — ticket categories
- `GET /users/agents` (AGENT, ADMIN) — active support agents
- `POST /users/agents` (ADMIN) — `{ name, email, password }` creates an agent account

## Tickets
- `GET /tickets?status=&priority=&search=` — role-filtered ticket list
- `POST /tickets` (CUSTOMER) — `{ title, description, categoryId?, priority? }`
- `GET /tickets/:id` — ticket and visible comments
- `PATCH /tickets/:id` (AGENT, ADMIN) — `{ status?, priority?, assignedAgentId? }`
- `POST /tickets/:id/comments` — `{ body, isInternal? }`; internal notes are only visible to agents/admins
- `POST /tickets/:id/feedback` (CUSTOMER) — `{ rating, comment? }`, only after resolution

## Common errors
- 400 invalid input
- 401 missing/invalid authentication
- 403 insufficient permission
- 404 resource not found
- 409 duplicate email
- 500 unexpected server error (generic message returned to client)

Responses use JSON. Never expose stack traces to clients.
