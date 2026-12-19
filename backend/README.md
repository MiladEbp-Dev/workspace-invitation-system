# Workspace Invitation System

A RESTful API built with **Laravel 12** for managing private workspaces, membership, and secure user invitations. Authentication uses **Laravel Sanctum** personal access tokens. The project is API-only; no frontend or email delivery is required.

## Features

- User registration, login, and logout using Sanctum tokens.
- Create multiple workspaces; the creator becomes the owner and is automatically added as a member.
- List workspaces that the authenticated user owns or has joined.
- Restrict workspace details to members and member lists to the owner.
- Invite an existing registered user by email (owner only).
- Generate a cryptographically random invitation token, return it once in the create response, and store only its SHA-256 hash.
- Expire invitations after 24 hours.
- Allow only the intended recipient to accept a pending, unexpired invitation.
- Allow the owner to revoke an active pending invitation.
- Prevent duplicate active invitations and duplicate workspace memberships.
- Prevent a user from creating two workspaces with the same name under the same owner (application-level validation).

## Technology

- PHP 8.2+ (subject to the project's Composer requirements)
- Laravel 12
- Laravel Sanctum
- MySQL for local application data
- SQLite in-memory for automated tests
- PHPUnit / Laravel Feature Tests

## Requirements

- PHP and the extensions required by Laravel, including PDO MySQL for MySQL usage
- Composer
- MySQL server
- PHP SQLite extensions (`pdo_sqlite`, `sqlite3`) to run the included tests

## Installation and setup

1. Extract or clone the project and open a terminal in the project directory.

   ```bash
   composer install
   ```

2. Create the environment file:

   **Windows (PowerShell):**
   ```powershell
   Copy-Item .env.example .env
   ```

   **macOS / Linux:**
   ```bash
   cp .env.example .env
   ```

3. Generate the application key:

   ```bash
   php artisan key:generate
   ```

4. Create an empty MySQL database, for example `workspace_invitation_system`, and set the corresponding values in `.env`:

   ```dotenv
   APP_NAME="Workspace Invitation System"
   APP_URL=http://127.0.0.1:8000

   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=workspace_invitation_system
   DB_USERNAME=root
   DB_PASSWORD=
   ```

   Set `DB_USERNAME` and `DB_PASSWORD` to match your own MySQL configuration.

5. Run migrations:

   ```bash
   php artisan migrate
   ```

6. Start the development server:

   ```bash
   php artisan serve
   ```

The API base URL is **`http://127.0.0.1:8000/api`**.

## Authentication

Registration and login return a Sanctum access token. Include that token on all protected endpoints:

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
Accept: application/json
Content-Type: application/json
```

The invitation **token** is separate from the Sanctum **access token**. Use the Sanctum token in the `Authorization` header, and pass the invitation token in the request body when accepting an invitation.

## API endpoints

All paths below are relative to `/api`.

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| POST | `/register` | Public | Register a user and receive an access token |
| POST | `/login` | Public | Log in and receive an access token |
| POST | `/logout` | Authenticated | Revoke the current access token |
| POST | `/workspaces` | Authenticated | Create a workspace and add its owner as a member |
| GET | `/workspaces` | Authenticated | List workspaces the user owns or has joined |
| GET | `/workspaces/{workspace}` | Workspace member | View workspace details |
| GET | `/workspaces/{workspace}/members` | Workspace owner | List members and their owner/member roles |
| GET | `/workspaces/{workspace}/invitations` | Workspace owner | List invitations for the workspace |
| POST | `/workspaces/{workspace}/invitations` | Workspace owner | Invite an existing user by email |
| DELETE | `/workspaces/{workspace}/invitations/{invitation}` | Workspace owner | Revoke an active pending invitation |
| POST | `/invitations/accept` | Authenticated invited user | Accept a valid invitation |

### 1. Register

**`POST /api/register`**

```json
{
  "name": "Alice Example",
  "email": "alice@example.com",
  "password": "password123",
  "password_confirmation": "password123"
}
```

**Expected success:** `201 Created`; the response includes an access token.

### 2. Login

**`POST /api/login`**

```json
{
  "email": "alice@example.com",
  "password": "password123"
}
```

**Expected success:** `200 OK`; the response includes an access token. Invalid credentials currently return `422 Unprocessable Entity` with a validation error on `email`.

### 3. Logout

**`POST /api/logout`**

Send the Sanctum bearer token. **Expected success:** `200 OK`; the current token is deleted.

### 4. Create workspace

**`POST /api/workspaces`**

```json
{
  "name": "Engineering Team"
}
```

**Example success (`201 Created`):**

```json
{
  "message": "Workspace created successfully.",
  "data": {
    "id": 1,
    "name": "Engineering Team",
    "owner_id": 1,
    "created_at": "2026-11-21T10:00:00.000000Z",
    "updated_at": "2026-11-21T10:00:00.000000Z"
  }
}
```

The creator is inserted into `workspace_user` automatically. Creating another workspace with the same name for the same owner returns `409 Conflict`; different owners may use the same name.

### 5. List workspaces

**`GET /api/workspaces`**

Returns workspaces in which the authenticated user is a member, including workspaces they created. **Expected success:** `200 OK`.

### 6. View workspace

**`GET /api/workspaces/1`**

Only a member may view workspace details. A non-member receives `403 Forbidden`.

### 7. List workspace members

**`GET /api/workspaces/1/members`**

Only the owner may list members. Each entry includes the user's ID, name, email, and a computed `role` of `owner` or `member`. Roles are derived by comparing the member's ID with `workspaces.owner_id`.

### 8. Create invitation

**`POST /api/workspaces/1/invitations`**

```json
{
  "email": "bob@example.com"
}
```

The email must belong to an existing registered user. The owner receives a response like:

```json
{
  "message": "Invitation created successfully.",
  "data": {
    "id": 1,
    "workspace_id": 1,
    "invited_user": {
      "id": 2,
      "name": "Bob Example",
      "email": "bob@example.com"
    },
    "status": "pending",
    "expires_at": "2026-11-22T10:00:00.000000Z",
    "token": "EXAMPLE_RANDOM_INVITATION_TOKEN"
  }
}
```

**Expected success:** `201 Created`. The token is shown here for illustration only; the actual API generates a random token. An existing member or a user with an active pending invitation cannot be invited again (`409 Conflict`).

**Important:** Save the returned raw invitation token. Only its hash is stored in the database, so it cannot be retrieved later from the invitation list.

### 9. List invitations

**`GET /api/workspaces/1/invitations`**

Only the workspace owner may view the invitation history. Invitation records include their status and related invited-user information; the stored token hash is hidden from API serialization. **Expected success:** `200 OK`.

### 10. Accept invitation

**`POST /api/invitations/accept`**

Authenticate as the **invited user** and send:

```json
{
  "token": "RAW_INVITATION_TOKEN_FROM_CREATE_RESPONSE"
}
```

**Example success (`200 OK`):**

```json
{
  "message": "Invitation accepted successfully.",
  "data": {
    "workspace_id": 1
  }
}
```

A successful acceptance creates a row in `workspace_user` and updates the invitation to `accepted`, with an `accepted_at` timestamp. Both changes run in a database transaction. The same invitation cannot be accepted twice.

An invalid token or a token belonging to a different user returns `404 Not Found`. An already accepted, revoked, or expired invitation returns `409 Conflict`.

### 11. Revoke invitation

**`DELETE /api/workspaces/1/invitations/1`**

Authenticate as the workspace owner. Only an active pending invitation may be revoked. **Expected success:** `200 OK`. Revocation sets the invitation status to `revoked` and records `revoked_at`. A revoked invitation cannot be accepted.

## Invitation lifecycle

1. The workspace owner invites an existing user by email.
2. The server creates a cryptographically random token and stores its SHA-256 hash, a `pending` status, and an expiry time 24 hours in the future.
3. The owner receives the raw token in the create response (no email is sent).
4. The invited user authenticates and submits the token to `/api/invitations/accept`.
5. The API checks the token hash, intended recipient, status, expiration, and existing membership.
6. If valid, the user becomes a member and the invitation is marked `accepted`.
7. The owner can revoke a still-pending, unexpired invitation. Expired, revoked, and accepted invitations cannot be used to join.

Invitation status values are `pending`, `accepted`, and `revoked`. Expiration is checked using `expires_at`; an expired invitation may still have the stored status `pending` but is no longer valid.

## Data model

| Table | Purpose |
| --- | --- |
| `users` | Registered users |
| `personal_access_tokens` | Sanctum authentication tokens |
| `workspaces` | Workspaces and their `owner_id` |
| `workspace_user` | Workspace membership; unique workspace/user pair |
| `workspace_invitations` | Invitation recipient, inviter, hashed token, status, and timestamps |

The owner is identified by `workspaces.owner_id`, not by a separate role column. The creator is also added to `workspace_user` so membership-based workspace queries include owned workspaces.

## Automated tests

The project includes **23 application-specific Feature Tests**:

| Test file | Tests | Coverage |
| --- | ---: | --- |
| `tests/Feature/AuthTest.php` | 6 | Registration, duplicate email, login, invalid credentials, logout, unauthenticated access |
| `tests/Feature/WorkspaceTest.php` | 5 | Workspace creation, duplicate names, access control, owner-only members, guest restrictions |
| `tests/Feature/WorkspaceInvitationTest.php` | 12 | Invitation creation, permissions, duplicates, acceptance, replay protection, revocation, expiration |

Run all tests:

```bash
php artisan test
```

The tests use `RefreshDatabase` and SQLite in-memory, configured in `phpunit.xml`. Ensure PHP's SQLite extensions are enabled. The latest reported local run completed with **23 passing tests and 62 assertions**.

## HTTP status codes

| Code | Meaning |
| --- | --- |
| `200` | Successful read, login, logout, acceptance, or revocation |
| `201` | Resource created |
| `401` | Authentication required |
| `403` | Authenticated user lacks permission |
| `404` | Resource or invitation token not found for the current user |
| `409` | Conflict: duplicate, invalid invitation state, or expired invitation |
| `422` | Input validation failure (including invalid login credentials in the current implementation) |

## Known limitations and scope

- **No frontend:** This is an API-only implementation.
- **No email sending:** Invitation tokens are returned to the owner in the API response and must be shared outside the application.
- **Registered users only:** Invitations can be sent only to email addresses already registered in the system.
- **Two membership roles:** Only `owner` and `member` are represented. Additional roles and ownership transfer are not implemented.
- **No automatic cleanup job:** Expired invitations are rejected at validation time but are not automatically deleted or assigned a separate `expired` status.
- **Workspace-name uniqueness is application-level:** Duplicate names for a single owner are checked in the controller. Unless a matching database unique index is added, concurrent requests may still create duplicates.
- **No dedicated invitation resend endpoint:** A new invitation may be created after a prior invitation is revoked or expires.

## Security notes

- Use HTTPS in deployed environments to protect bearer tokens.
- Do not commit `.env` or share real application credentials.
- Invitation tokens are generated with `random_bytes(32)` and only their SHA-256 hashes are persisted.
- Protected routes require Sanctum authentication, and workspace/invitation operations enforce owner, member, or invited-recipient restrictions.
- Workspace membership has a unique database constraint on `(workspace_id, user_id)`.

## Submission

Include the Laravel source code, migrations, tests, this README, and `.env.example`. Exclude `.env`, `vendor/`, `node_modules/`, and other local secrets or generated dependencies from the submitted ZIP. Dependencies can be installed using `composer install`.
