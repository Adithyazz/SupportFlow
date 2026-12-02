# System Design

## Goals
Provide a simple, accessible support workflow for customers, agents, and administrators.

## Core workflows
1. Customer registers or signs in.
2. Customer creates a ticket with category, priority, title, and description.
3. Agent reviews the queue, assigns a ticket, and updates its status.
4. Customer and agent exchange comments.
5. Customer can submit a 1–5 rating after resolution.

## Roles
- CUSTOMER: create tickets, view own tickets, comment on own tickets, submit feedback after resolution.
- AGENT: view unassigned and assigned tickets, view permitted ticket details, comment, update status/priority/assignment.
- ADMIN: agent-level workflow access; administrative analytics are role-aware.

## Data model
`users` 1—N `tickets` as customer; `users` 1—N `tickets` as assigned agent; `categories` 1—N `tickets`; `tickets` 1—N `ticket_comments`; `tickets` 1—0..1 `feedback`.

## Non-functional considerations
- Password hashes use bcrypt.
- JWTs have a bounded lifetime.
- SQL uses parameterised statements.
- Tables use InnoDB, foreign keys, indexes, and a rating constraint.
- UI supports responsive layouts, semantic controls, visible focus, and reduced motion.
- No file upload endpoint is enabled in this version, reducing attachment-related attack surface.

## Future improvements
Email verification, password reset, notification delivery, audit log, pagination, SLA policies, file scanning, observability, and automated backup/restore drills.
