# PrimeTrade Internship Assignment

Scalable REST API with authentication, role-based access, and Task CRUD plus a basic React frontend.

## Tech Stack

- Backend: Django, Django REST Framework, SimpleJWT, drf-spectacular
- Database: PostgreSQL (with SQLite fallback when `POSTGRES_DB` is not set)
- Frontend: React (Vite)
- API Docs: Swagger/OpenAPI + Postman collection

## Project Structure

- `backend/` Django API (`/api/v1`)
- `frontend/` React app for auth and task CRUD
- `postman/PrimeTrade_Assignment.postman_collection.json` API collection

## Backend Setup

1. Create and activate Python environment.
2. Install dependencies:
   - `pip install -r backend/requirements.txt`
3. Configure environment:
   - Copy `backend/.env.example` to `backend/.env`
4. Run migrations:
   - `python backend/manage.py migrate`
5. Run server:
   - `python backend/manage.py runserver`

Swagger docs:
- `http://127.0.0.1:8000/api/docs/`

Schema endpoint:
- `http://127.0.0.1:8000/api/schema/`

## Frontend Setup

1. Install dependencies:
   - `cd frontend && npm install`
2. Configure environment:
   - Copy `frontend/.env.example` to `frontend/.env`
3. Run app:
   - `npm run dev`

Frontend URL:
- `http://localhost:5173`

## Implemented Features

### Authentication

- `POST /api/v1/auth/register/`
- `POST /api/v1/auth/login/`
- `POST /api/v1/auth/token/refresh/`
- `GET /api/v1/auth/me/`

Passwords are hashed using Django's auth system.

### Role-Based Access

- User roles: `user`, `admin`
- `user`: can access only their own tasks
- `admin`: can access all tasks

### Task CRUD

- `GET /api/v1/tasks/`
- `POST /api/v1/tasks/`
- `GET /api/v1/tasks/{id}/`
- `PUT /api/v1/tasks/{id}/`
- `PATCH /api/v1/tasks/{id}/`
- `DELETE /api/v1/tasks/{id}/`

Includes pagination, search, and ordering support.

## Create an Admin Role User

After creating a user, promote via Django shell:

- `python backend/manage.py shell`
- `from apps.accounts.models import User`
- `u = User.objects.get(username='your_username')`
- `u.role = 'admin'; u.save()`

## Security Notes

- JWT bearer token authentication for protected endpoints
- Input validation in serializers
- Centralized API error handler for clean error responses
- Configurable CORS allowlist

## Scalability Note (Short)

- Modular app structure (`accounts`, `tasks`, `core`) enables adding new domains without coupling.
- API versioning (`/api/v1`) allows iterative evolution without breaking clients.
- Stateless JWT auth supports horizontal scaling behind a load balancer.
- Pagination and indexed task queries improve performance as data grows.
- Next steps for production: Redis caching for frequent list queries, async workers for background jobs, containerized deployment.
