# Workspace Invitation System

A full-stack workspace management and invitation system built with Laravel 12, Vue.js 3, and TypeScript.

The application allows users to create private workspaces, manage members, send invitations, and securely join workspaces through token-based invitations.

## Key Features

### Authentication & Authorization

- User registration, login, and logout
- Token-based authentication using Laravel Sanctum
- Protected API endpoints
- Protected frontend routes
- Persistent authentication across page refreshes
- Client-side inactivity management
- Centralized unauthorized response handling
- Role-based access control for workspace owners and members

### Workspace Management

- Create private workspaces
- View accessible workspaces
- Search and filter workspaces
- View workspace details
- View workspace members
- Distinguish between owner and member roles

### Invitation Management

- Send invitations to registered users
- View and manage sent invitations
- View received invitations
- Accept invitations
- Revoke pending invitations
- Track invitation status
- Automatic invitation expiration
- Prevent duplicate invitations and memberships
- Secure, single-use invitation tokens

### Dashboard

- Dynamic statistics retrieved from the backend
- Workspace overview
- Invitation overview
- Recent workspace activity
- Reusable UI components
- Loading, success, and error states

## Technology Stack

### Backend

| Technology | Version |
|---|---|
| PHP | 8.2+ |
| Laravel | 12 |
| Laravel Sanctum | 4 |
| PHPUnit | 11.5 |
| Composer | Dependency Management |

### Frontend

| Technology | Version |
|---|---|
| Vue.js | 3.5 |
| TypeScript | 6.0 |
| Pinia | 4 |
| Vue Router | 5 |
| Tailwind CSS | 4.3 |
| Axios | 1.22 |
| Vite | 8.2 |
| GSAP | 3.15 |

## Project Architecture

The project follows a monorepo structure, keeping the backend and frontend applications in a single repository while maintaining separation of responsibilities.

```text
workspace-invitation-system/
├── backend/
│   ├── app/
│   ├── bootstrap/
│   ├── config/
│   ├── database/
│   ├── routes/
│   ├── storage/
│   ├── tests/
│   ├── .env.example
│   └── composer.json
├── frontend/
│   ├── public/
│   ├── src/
│   ├── .env.example
│   └── package.json
├── screenshots/
├── .gitignore
└── README.md
```

### Backend Architecture

- RESTful API architecture
- Eloquent ORM
- Database migrations and factories
- Request validation
- Authentication and authorization
- Business rule enforcement
- JSON API responses
- Automated feature tests

### Frontend Architecture

- Component-based architecture
- Vue Composition API
- TypeScript interfaces and type safety
- Centralized state management with Pinia
- Dedicated API service layer
- Axios request and response interceptors
- Vue Router navigation guards
- Reusable components
- Reactive state and computed properties

## Business Rules

### Workspaces

- Each workspace belongs to an owner.
- The creator automatically becomes a workspace member.
- Workspace names must be unique for each owner.
- Users can access workspaces they belong to.
- Workspace membership cannot be duplicated.

### Invitations

- Only workspace owners can send invitations.
- Invitations can only be sent to registered users.
- Existing workspace members cannot be invited again.
- Duplicate pending invitations are prevented.
- Invitations expire after 24 hours.
- Only the intended recipient can accept an invitation.
- Invitations can only be accepted once.
- Only pending invitations can be revoked.
- Successful acceptance creates a workspace membership.

## Database Design

The core database structure consists of four main tables.

| Table | Responsibility |
|---|---|
| users | User accounts |
| workspaces | Workspace information and ownership |
| workspace_users | Workspace memberships |
| workspace_invitations | Invitation lifecycle management |

### Relationships

- A user can own multiple workspaces.
- A workspace belongs to one owner.
- Users and workspaces have a many-to-many relationship.
- A workspace can have multiple invitations.
- Each invitation belongs to an intended recipient.

Database constraints and foreign keys help maintain referential integrity and prevent duplicate records.

## Authentication & Security

The application uses Laravel Sanctum for API token authentication.

Security and session management include:

- Bearer token authentication
- Password hashing
- Protected API endpoints
- Server-side request validation
- Workspace ownership verification
- Invitation recipient verification
- SHA-256 invitation token hashing
- Single-use invitation tokens
- Invitation expiration
- Duplicate membership prevention
- Environment-based configuration

The frontend stores authentication information in local storage to maintain authentication across page refreshes.

Axios interceptors attach authentication tokens to API requests and handle unauthorized responses centrally.

The frontend also implements a configurable inactivity timeout, with a default value of five minutes. Expired inactivity sessions are detected before protected API requests.

## Core API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/register | Register a new user |
| POST | /api/login | Authenticate a user |
| POST | /api/logout | Log out the authenticated user |

### Workspaces

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/workspaces | List accessible workspaces |
| POST | /api/workspaces | Create a workspace |
| GET | /api/workspaces/{workspace}/members | List workspace members |

### Invitations

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/workspaces/{workspace}/invitations | Create an invitation |
| GET | /api/workspaces/{workspace}/invitations | List workspace invitations |
| POST | /api/invitations/accept | Accept an invitation |
| DELETE | /api/workspaces/{workspace}/invitations/{id} | Revoke an invitation |

## Installation Guide

### Prerequisites

- PHP 8.2 or higher
- Composer
- Node.js 22.18+ within the 22.x release line, or Node.js 24.12+
- npm
- A Laravel-compatible database

### 1. Clone the Repository

```bash
git clone https://github.com/MiladEbp-Dev/workspace-invitation-system.git
cd workspace-invitation-system
```

### 2. Backend Setup

```bash
cd backend
composer install
```

Create a local environment file:

```bash
cp .env.example .env
```

For Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Configure the database connection in the `.env` file and create the database if required.

Generate the application key and run migrations:

```bash
php artisan key:generate
php artisan migrate
```

Start the Laravel development server:

```bash
php artisan serve
```

The backend is available at:

```text
http://127.0.0.1:8000
```

### 3. Frontend Setup

Open a separate terminal from the repository root.

```bash
cd frontend
npm ci
```

Create the frontend environment file:

```bash
cp .env.example .env
```

For Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Configure the environment variables:

```dotenv
VITE_API_BASE_URL=http://127.0.0.1:8000/api
VITE_AUTH_IDLE_TIMEOUT=5
```

Start the frontend development server:

```bash
npm run dev
```

Open the local URL displayed by Vite.

## Testing

The backend includes automated feature tests organized around the main application modules.

| Test File | Module |
|---|---|
| AuthTest.php | Authentication |
| WorkspaceTest.php | Workspace management |
| WorkspaceInvitationTest.php | Invitation management |

To execute the backend test suite:

```bash
cd backend
php artisan test
```

Use a dedicated testing database when running database-related tests.

### Frontend Type Checking

```bash
cd frontend
npm run type-check
```

### Frontend Production Build

```bash
npm run build
```
## Screenshots

### 1. Login

![Login](screenshots/01-login.png)

### 2. Register

![Register](screenshots/02-register.png)

### 3. Dashboard

![Dashboard](screenshots/03-dashboard.png)

### 4. Workspaces

![Workspaces](screenshots/04-workspaces.png)

### 5. Create Workspace

![Create Workspace](screenshots/05-create-workspace.png)

### 6. Workspace Details

![Workspace Details](screenshots/06-workspace-details.png)

### 7. Workspace Members

![Workspace Members](screenshots/07-workspace-members.png)

### 8. Invitation Management

![Invitation Management](screenshots/08-invitation-management.png)

### 9. Send Invitation

![Send Invitation](screenshots/09-send-invitation.png)

### 10. Received Invitations

![Received Invitations](screenshots/10-received-invitations.png)

### 11. Accept Invitation

![Accept Invitation](screenshots/11-accept-invitation.png)

## Future Improvements

- HttpOnly cookie-based authentication
- Email-based invitation delivery
- Real-time notifications
- Expanded frontend automated testing
- Docker-based development environment
- CI/CD integration
- API documentation using OpenAPI

## Author

**Milad**

Full-Stack Developer

Specializing in Laravel, PHP, Vue.js, TypeScript, RESTful APIs, and database-driven web applications.

GitHub: [MiladEbp-Dev](https://github.com/MiladEbp-Dev)

---

Developed as a full-stack portfolio project demonstrating practical software architecture, authentication, authorization, business logic, database relationships, API integration, and frontend state management.