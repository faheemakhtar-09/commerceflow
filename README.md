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
| Catalog | Products, categories and brands |
| Theme | The look of the site: colors, font and logo. Also the header and footer links |
| Inventory | Stock |
| Order | Customer orders |
| Payment | Payments |
| Notification | Messages to users |

### Login and roles

1. A user logs in with a mobile number and a 6-digit code. A new number gets an account. Or they register with an email and password, and verify the email with a code.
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

**2. Create the databases** in `psql`, with your own password:

```sql
CREATE USER commerceflow WITH PASSWORD 'change_me';
CREATE DATABASE auth_db OWNER commerceflow;
CREATE DATABASE catalog_db OWNER commerceflow;
CREATE DATABASE theme_db OWNER commerceflow;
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

**6. Set up and start the Catalog Service** from the root folder, in another terminal:

```bash
cd backend/services/catalog-service
cp .env.example .env
```

In `.env`, set `DB_PASSWORD`, and set `JWT_ACCESS_SECRET` to the same value as in the Auth Service. Then run:

```bash
npm run migrate
npm run seed   # optional: sample categories and brands
npm run dev
```

**7. Set up and start the Theme Service** from the root folder, in another terminal:

```bash
cd backend/services/theme-service
cp .env.example .env
```

Set `DB_PASSWORD` and `JWT_ACCESS_SECRET` in `.env` as in step 6. Then run:

```bash
npm run migrate   # also adds the default theme
npm run seed      # optional: sample header and footer links
npm run dev
```

**8. Start the API Gateway** from the root folder, in another terminal:

```bash
cp backend/api-gateway/.env.example backend/api-gateway/.env
```

In the new `.env`, set `JWT_ACCESS_SECRET` to the same value as in the Auth Service, then run:

```bash
npm run dev:gateway
```

**9. Start the frontend** from the root folder, in another terminal:

```bash
npm run dev:frontend
```

| | URL |
| --- | --- |
| Frontend | <http://localhost:5173> |
| API (through the gateway) | <http://localhost:4000/api/v1> |
| Auth API docs (Swagger) | <http://localhost:4000/api-docs/auth> |
| Catalog API docs (Swagger) | <http://localhost:4000/api-docs/catalog> |
| Theme API docs (Swagger) | <http://localhost:4000/api-docs/themes> |

After the first setup, one command from the root folder starts the gateway and all the services:

```bash
npm run dev:backend
```

In development, login and verification codes are printed in the Auth Service terminal, or on the `auth` lines of `dev:backend`. Email codes are also sent by email, with the `EMAIL_` settings in the Auth Service `.env`. Sending codes by SMS is not built yet.

### Create an admin or vendor

Register and verify an account, then run this in `auth_db`, with `ADMIN` or `VENDOR`:

```sql
UPDATE users
SET role_id = (SELECT id FROM roles WHERE name = 'ADMIN')
WHERE email = 'you@example.com';
```

For an account that logs in by mobile, use `WHERE phone = '+919876543210'` instead.

Log in again afterwards, because the role is stored in the access token. Admins then see "Admin panel" in the account menu, which opens <http://localhost:5173/admin>.

To run the Auth Service tests, create a database named `auth_test_db` in the same way as `auth_db`, then run `npm test` in its folder.

## Catalog

| | Who can do it |
| --- | --- |
| Read active products, categories and brands | Everyone |
| Create products | Vendors |
| Change or delete a product | The vendor who owns it, and admins |
| Change categories and brands | Admins |

New products are drafts, which only their vendor and admins can see. Set the status to `ACTIVE` to publish one. Stock quantities belong to the Inventory Service, so the catalog does not store them.

To run the Catalog Service tests, create a database named `catalog_test_db` in the same way as `catalog_db`, then run `npm test` in its folder.

## Themes

Admins create themes and choose which one is active. The active theme applies to the whole site, and anyone can read it at `/api/v1/themes/active`. There is always exactly one: activating a theme replaces the previous one, and the active theme cannot be deleted.

The same service stores the header and footer links. Everyone can read the visible ones at `/api/v1/menus`, and admins manage them at `/api/v1/menu-items`.

To run the Theme Service tests, create a database named `theme_test_db` in the same way as `theme_db`, then run `npm test` in its folder.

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
