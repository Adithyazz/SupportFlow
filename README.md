# SupportFlow
Customer Support & Feedback Management Platform built with React, TypeScript, Express, and MySQL.

## Features
- Role-based authentication: Customer, Support Agent, Admin
- Customers create and track support tickets and add comments
- Agents view, assign, prioritise, and update tickets
- Dashboard metrics and ticket activity
- MySQL schema with foreign keys, indexes, and constraints
- Jest + React Testing Library component tests
- Jest + Supertest API tests
- Playwright end-to-end smoke test
- GitHub Actions CI
- Accessible forms, keyboard focus states, semantic layout, responsive UI

## Requirements
- Node.js 20 or later and npm
- MySQL Server 8 or later
- MySQL Workbench (recommended, optional)
- VS Code (recommended)

**Docker is not used or required.**

## 1. Set up MySQL
1. Start MySQL Server.
2. Open MySQL Workbench and connect to your local server.
3. Open `database/schema.sql`.
4. Execute the complete script. It creates the `supportflow` database, tables, indexes, relationships, and ticket categories.

Alternatively, from a terminal:
```bash
mysql -u root -p < database/schema.sql
```

## 2. Configure and start the backend
Open a terminal in the `server` folder:
```bash
npm install
```
Copy `server/.env.example` to `server/.env` and enter your local MySQL username/password. Set a unique JWT secret of at least 32 characters.

Example local configuration:
```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=3306
DB_NAME=supportflow
DB_USER=root
DB_PASSWORD=your_mysql_password
JWT_SECRET=replace-with-a-long-random-secret-at-least-32-characters
CLIENT_ORIGIN=http://localhost:5173
```

Then run:
```bash
npm run seed
npm run dev
```
The API runs at http://localhost:5000. Health check: http://localhost:5000/api/health.

## 3. Configure and start the frontend
Open a second terminal in the `client` folder:
```bash
npm install
```
Copy `client/.env.example` to `client/.env` (the default `/api` works with the Vite proxy), then run:
```bash
npm run dev
```
Open http://localhost:5173.

## Demo accounts
The seed script creates these local demonstration accounts:
- Admin: `admin@supportflow.local` / `Admin123!`
- Agent: `agent@supportflow.local` / `Agent123!`
- Customer: `customer@supportflow.local` / `Customer123!`

These credentials are for local use only. Change them and all secrets before any public deployment.

## Tests
Backend:
```bash
cd server
npm test
```
Frontend unit/component tests:
```bash
cd client
npm test
npm run build
```
Playwright E2E (the API and frontend must be running, and the browser must be installed):
```bash
cd client
npx playwright install chromium
npm run test:e2e
```

## Deployment
For a conventional deployment without Docker:
- Host the React/Vite production build on a static hosting provider.
- Host the Express API on a Node.js application hosting provider.
- Use a managed MySQL 8 database.
- Run `database/schema.sql` against the production MySQL database.
- Configure the API environment variables in the hosting dashboard.
- Set `CLIENT_ORIGIN` to the deployed frontend origin.
- Set `VITE_API_URL` to the deployed API URL (for example `https://your-api.example.com/api`) before building the frontend, or configure a same-origin reverse proxy for `/api`.
- Build the frontend with `npm run build` and deploy the generated `client/dist` folder.
- Never deploy with the sample credentials or development secrets.

## GitHub workflow
Use Issues for bugs/features, create a feature branch, open a PR, complete the PR checklist, and require CI checks before merging. See `.github/ISSUE_TEMPLATE/` and `.github/PULL_REQUEST_TEMPLATE.md`.

## Documentation
- `docs/ARCHITECTURE.md`
- `docs/SYSTEM_DESIGN.md`
- `docs/API_DOCUMENTATION.md`
- `docs/USER_GUIDE.md`
- `docs/ACCESSIBILITY_AND_PERFORMANCE.md`

## Security and production-readiness notes
This is a portfolio starter, not a certified production service. Before handling real customer data, add email verification, password reset, audit logging, backups, monitoring, malware scanning if uploads are introduced, pagination, and a formal security review. The current project intentionally does not implement file uploads.
