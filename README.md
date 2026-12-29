# CommerceFlow

CommerceFlow is a multi-vendor e-commerce platform built as microservices, with a React frontend. It is in early development: the Auth Service is the only backend service implemented so far.

## Status

| Part | Location | Port | Status |
| --- | --- | --- | --- |
| Auth Service | `backend/services/auth-service` | 4001 | Implemented; codes are not emailed yet |
| Frontend | `frontend` | 5173 | Vite starter page, not connected to the API |
| API Gateway | `backend/api-gateway` | – | Not started |
| Catalog Service | `backend/services/catalog-service` | – | Not started |
| Inventory Service | `backend/services/inventory-service` | – | Not started |
| Notification Service | `backend/services/notification-service` | – | Not started |
| Order Service | `backend/services/order-service` | – | Not started |
| Payment Service | `backend/services/payment-service` | – | Not started |
| Vendor Service | `backend/services/vendor-service` | – | Not started |
| Shared packages (`config`, `contracts`, `logger`) | `backend/packages` | – | Not started |

The parts that are not started are empty folders. Git does not track empty folders, so they are missing from a fresh clone.

## Tech stack

- **Backend:** Node.js, TypeScript, Express 5, PostgreSQL, Sequelize, Umzug (migrations), Zod (validation), JSON Web Tokens, bcrypt, Swagger
- **Frontend:** React 19, TypeScript, Vite, MUI, Axios
- **Repository:** npm workspaces, with one `package-lock.json` at the root

## Getting started

### Requirements

- Node.js 22.12 or later (developed on 24)
- PostgreSQL (tested with version 18)

### 1. Install dependencies

From the repository root:

```bash
npm install
```

### 2. Create the database

Run this in `psql` as a PostgreSQL administrator, with your own password:

```sql
CREATE USER commerceflow WITH PASSWORD 'change_me';
CREATE DATABASE auth_db OWNER commerceflow;
```

### 3. Configure the Auth Service

```bash
cd backend/services/auth-service
cp .env.example .env
```

Edit `.env`:

| Variable | Description |
| --- | --- |
| `NODE_ENV` | `development`, `production` or `test` |
| `PORT` | HTTP port, 4001 by default |
| `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` | PostgreSQL connection |
| `JWT_ACCESS_SECRET` | Signs access tokens; at least 32 characters |
| `JWT_REFRESH_SECRET` | Signs refresh tokens; at least 32 characters |

The example secrets are too short, so the service will not start until you replace them. Generate a different value for each one:

```bash
openssl rand -hex 32
```

### 4. Create the tables and roles

Still in `backend/services/auth-service`:

```bash
npm run migrate
node --env-file=.env --import tsx src/database/seed.ts
```

The second command adds the `CUSTOMER`, `VENDOR` and `ADMIN` roles. Registration fails without them.

### 5. Start the Auth Service

```bash
npm run dev
```

- API: <http://localhost:4001/api/v1>
- Swagger docs: <http://localhost:4001/api-docs> (not available in production)

### 6. Start the frontend

From the repository root, in another terminal:

```bash
npm run dev:frontend
```

It opens on <http://localhost:5173>.

### Create the first admin

New accounts are always customers, and no endpoint assigns roles yet. Register and verify an account, then run this on `auth_db`:

```sql
UPDATE users
SET role_id = (SELECT id FROM roles WHERE name = 'ADMIN')
WHERE email = 'you@example.com';
```

## Auth Service API

All paths start with `/api/v1`. Request and response details are in the Swagger docs.

"Logged in" endpoints need an `Authorization: Bearer <accessToken>` header. "Admin" endpoints also need the `ADMIN` role.

### Authentication

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| POST | `/auth/register` | Public | Register a customer |
| POST | `/auth/login` | Public | Log in |
| POST | `/auth/refresh-token` | Refresh cookie | Get a new access token |
| POST | `/auth/logout` | Refresh cookie | End the session |
| GET | `/auth/me` | Logged in | Get the logged-in user |

### One-time codes

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| POST | `/otp/generate` | Public | Send a code |
| POST | `/otp/resend` | Public | Send a new code, replacing the last one |
| POST | `/otp/verify` | Public | Verify a code |

Each request needs a `purpose`: `EMAIL_VERIFICATION` or `PASSWORD_RESET`.

### Passwords

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| POST | `/password/forgot` | Public | Send a password reset code |
| POST | `/password/reset` | Reset token | Set a new password |
| PUT | `/password/change` | Logged in | Change the password |

### Users

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| GET | `/users/profile` | Logged in | Get your profile |
| PUT | `/users/profile` | Logged in | Update your name |
| GET | `/users?page=1&limit=20` | Admin | List users |
| GET | `/users/:id` | Admin | Get a user |
| PATCH | `/users/:id/status` | Admin | Set status to `ACTIVE`, `INACTIVE` or `SUSPENDED` |

### Roles

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| POST | `/roles` | Admin | Create a role |
| GET | `/roles` | Admin | List roles |
| GET | `/roles/:id` | Admin | Get a role |
| PUT | `/roles/:id` | Admin | Update a role |
| DELETE | `/roles/:id` | Admin | Delete a role that no user has |

The three built-in roles cannot be renamed or deleted.

### Response format

Success (`data` is left out when there is nothing to return):

```json
{ "success": true, "message": "Login successful", "data": {} }
```

Error (validation errors also include an `errors` list with `field` and `message`):

```json
{ "success": false, "code": "INVALID_CREDENTIALS", "message": "Invalid email or password" }
```

## How authentication works

**Registration.** Register, request an `EMAIL_VERIFICATION` code, then verify it. Users cannot log in until their email is verified.

**Sessions.** Login returns an access token that lasts 15 minutes and sets a refresh token in an HTTP-only cookie that lasts 7 days. Each refresh replaces the refresh token. Using an old one again ends that session, because it may have been stolen.

**Password reset.**

1. `POST /password/forgot` sends a code.
2. `POST /otp/verify` with purpose `PASSWORD_RESET` returns a `resetToken`. It works once and lasts 10 minutes.
3. `POST /password/reset` sets the new password and ends every session.

**Code limits.** Codes last 5 minutes and allow 5 wrong attempts. For each purpose, a user can request one code per minute and 5 per hour.

**Codes in development.** Emails are not sent yet. With `NODE_ENV=development`, codes are printed in the Auth Service terminal.

## Project structure

```text
commerceflow/
├── backend/
│   ├── api-gateway/
│   ├── packages/            # Shared code: config, contracts, logger
│   └── services/
│       ├── auth-service/
│       │   └── src/
│       │       ├── config/        # Environment, Swagger, token and OTP settings
│       │       ├── controllers/   # HTTP requests and responses
│       │       ├── database/      # Connection, migrations and seed script
│       │       ├── errors/        # AppError
│       │       ├── middlewares/   # Authentication and error handling
│       │       ├── models/        # Sequelize models
│       │       ├── repositories/  # Database queries
│       │       ├── routes/        # Endpoints and their Swagger docs
│       │       ├── seeders/       # Built-in roles
│       │       ├── services/      # Business logic
│       │       ├── utils/         # Hashing, tokens and cookies
│       │       └── validators/    # Zod schemas
│       └── ...                    # Other services
├── docs/                    # Architecture, database and decisions (empty)
├── frontend/
└── scripts/                 # Empty
```

A request passes through route → controller → service → repository → model.

## Commands

From the repository root:

| Command | Purpose |
| --- | --- |
| `npm run dev:frontend` | Start the frontend |
| `npm run build:frontend` | Build the frontend |
| `npm run lint --workspace=frontend` | Lint the frontend |

From `backend/services/auth-service`:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start and restart on changes |
| `npm run migrate` | Run pending migrations |
| `npm run build` | Compile to `dist/` |
| `npm start` | Run the compiled service |

There are no automated tests yet.

## Next steps

- Send verification and password reset codes by email
- Add an admin endpoint that assigns roles to users
- Add automated tests for the Auth Service
- Connect the frontend to the Auth Service (this needs a Vite proxy, CORS or the API Gateway)
- Build the API Gateway and the remaining services
