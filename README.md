# CommerceFlow

CommerceFlow is a multi-vendor e-commerce platform. Vendors sell their products, customers buy them, and admins manage the platform.

It uses a microservices architecture: each business area is a separate service, and a React frontend is the user interface.

**Tech stack:** React, TypeScript, Vite, MUI, Node.js, Express, PostgreSQL, Sequelize

## How it works

```text
Frontend (React)  →  API Gateway  →  Services  →  PostgreSQL
```

The API Gateway is the single entry point to the backend. It passes each request to the service responsible for it:

| Service | Responsibility |
| --- | --- |
| Auth | Accounts, login, passwords and roles |
| Vendor | Vendor accounts |
| Catalog | Products |
| Inventory | Stock |
| Order | Customer orders |
| Payment | Payments |
| Notification | Messages to users |

### Login and roles

1. A user registers and verifies their email with a 6-digit code.
2. Login returns a 15-minute access token and stores a 7-day refresh token in a secure cookie.
3. The frontend sends the access token with each request as `Authorization: Bearer <token>`.
4. When the access token expires, the refresh token is used to get a new one.

Each user has one role: `CUSTOMER`, `VENDOR` or `ADMIN`. New users are customers.

## Setup

You need Node.js 22.15 or later, and PostgreSQL.

**1. Install dependencies** from the root folder:

```bash
npm install
```

**2. Create the database** in `psql`, with your own password:

```sql
CREATE USER commerceflow WITH PASSWORD 'change_me';
CREATE DATABASE auth_db OWNER commerceflow;
```

**3. Configure the Auth Service:**

```bash
cd backend/services/auth-service
cp .env.example .env
```

In `.env`, set `DB_PASSWORD` to your password. Then set `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET` to two different values of at least 32 characters. This command generates one:

```bash
openssl rand -hex 32
```

**4. Create the tables and roles:**

```bash
npm run migrate
node --env-file=.env --import tsx src/database/seed.ts
```

**5. Start the Auth Service:**

```bash
npm run dev
```

**6. Start the API Gateway** from the root folder, in another terminal:

```bash
cp backend/api-gateway/.env.example backend/api-gateway/.env
```

In the new `.env`, set `JWT_ACCESS_SECRET` to the same value as in the Auth Service, then run:

```bash
npm run dev:gateway
```

**7. Start the frontend** from the root folder, in another terminal:

```bash
npm run dev:frontend
```

| | URL |
| --- | --- |
| Frontend | <http://localhost:5173> |
| API (through the gateway) | <http://localhost:4000/api/v1> |
| API docs (Swagger) | <http://localhost:4001/api-docs> |

In development, verification codes are printed in the Auth Service terminal.

### Create an admin

Register and verify an account, then run this in `auth_db`:

```sql
UPDATE users
SET role_id = (SELECT id FROM roles WHERE name = 'ADMIN')
WHERE email = 'you@example.com';
```

## Project structure

```text
commerceflow/
├── backend/
│   ├── api-gateway/    # Entry point to the backend
│   ├── packages/       # Code shared by the services
│   └── services/       # One folder per service
├── docs/               # Project documentation
├── frontend/           # React application
└── scripts/            # Helper scripts
```
