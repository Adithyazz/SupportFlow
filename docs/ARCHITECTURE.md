# Architecture

## Overview
SupportFlow is a three-tier web application:
- React + TypeScript client
- Express REST API
- MySQL relational database

The browser communicates with the API over JSON/HTTPS. The API validates input, authenticates requests with JWT, applies role-based authorisation, and accesses MySQL through a connection pool.

## Main modules
- `context/AuthContext`: session state and authentication actions
- `pages`: route-level screens
- `lib/api`: shared Axios client and bearer-token injection
- `middleware/auth.js`: JWT authentication and role checks
- `controllers`: request validation and business operations
- `database/schema.sql`: relational model and constraints

## Trust boundaries
The client is untrusted. All authorisation and validation are repeated on the server. Passwords are stored as bcrypt hashes. JWTs expire after eight hours. The API uses Helmet, CORS allowlisting, JSON size limits, and authentication rate limiting.

## Deployment topology
Nginx serves the built client and reverse-proxies `/api` to Express. Express connects to MySQL on a private Docker network. Production deployments should use TLS and managed secrets.
