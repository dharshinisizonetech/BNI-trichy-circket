# Form Submission API

A production-ready REST API built with **FastAPI**, **PostgreSQL**, **MinIO**, **SQLAlchemy (async)**, **Pydantic v2**, and **Alembic**.

---

## Tech Stack

| Layer         | Technology                    |
|---------------|-------------------------------|
| Framework     | FastAPI 0.115                 |
| Database      | PostgreSQL 16 + asyncpg       |
| ORM           | SQLAlchemy 2.0 (async)        |
| Migrations    | Alembic                       |
| Object Storage| MinIO (S3-compatible)         |
| Validation    | Pydantic v2                   |
| Server        | Uvicorn                       |
| Containers    | Docker + Docker Compose       |

---

## Project Structure

```
app/
├── main.py                 # FastAPI app, CORS, lifespan
├── api/
│   └── routes.py           # POST/GET/DELETE /users endpoints
├── core/
│   └── config.py           # Settings (pydantic-settings, .env)
├── db/
│   ├── session.py          # Async engine, session factory, get_db()
│   └── models.py           # SQLAlchemy User model
├── schemas/
│   └── user.py             # Pydantic request/response schemas
├── services/
│   └── minio_client.py     # Upload, delete, presigned URL helpers
├── crud/
│   └── user.py             # DB CRUD operations
└── utils/
    └── helpers.py          # parse_uuid, clamp

alembic/
├── env.py                  # Async-aware Alembic env
└── versions/
    └── 0001_initial.py     # Initial users table migration

tests/
└── test_api.py             # Unit + integration tests (mocked)

docker-compose.yml
Dockerfile
requirements.txt
.env.example
```

---

## Quick Start

### Option A — Docker Compose (Recommended)

```bash
# 1. Clone and enter the project
cd fastapi_project

# 2. Create your .env file
cp .env.example .env
# Edit .env if you want custom credentials

# 3. Start all services (PostgreSQL + MinIO + FastAPI)
docker compose up --build

# API:          http://localhost:8000
# Swagger UI:   http://localhost:8000/docs
# MinIO Console:http://localhost:9001  (minioadmin / minioadmin)
```

Migrations run automatically inside the `api` container on startup.

---

### Option B — Local Development (Manual)

#### 1. Prerequisites

- Python 3.12+
- PostgreSQL running locally
- MinIO running locally

#### 2. Start PostgreSQL

```bash
# macOS (Homebrew)
brew services start postgresql@16

# Ubuntu / Debian
sudo systemctl start postgresql

# Create the database
psql -U postgres -c "CREATE DATABASE formdb;"
```

#### 3. Start MinIO

```bash
# Download binary (macOS/Linux)
wget https://dl.min.io/server/minio/release/linux-amd64/minio
chmod +x minio
MINIO_ROOT_USER=minioadmin MINIO_ROOT_PASSWORD=minioadmin ./minio server ./data --console-address ":9001"

# Or with Docker
docker run -d -p 9000:9000 -p 9001:9001 \
  -e MINIO_ROOT_USER=minioadmin \
  -e MINIO_ROOT_PASSWORD=minioadmin \
  minio/minio server /data --console-address ":9001"
```

#### 4. Install Python dependencies

```bash
python -m venv .venv
source .venv/bin/activate       # Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

#### 5. Configure environment

```bash
cp .env.example .env
# Edit .env with your local PostgreSQL / MinIO credentials
```

#### 6. Run Alembic migrations

```bash
alembic upgrade head
```

#### 7. Start the API server

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Visit **http://localhost:8000/docs** for the interactive Swagger UI.

---

## API Reference

### `POST /api/v1/users/`
Create a new user entry. Accepts `multipart/form-data`.

| Field       | Type   | Required | Notes                             |
|-------------|--------|----------|-----------------------------------|
| name        | string | ✅       |                                   |
| business    | string | ✅       |                                   |
| category    | string | ✅       |                                   |
| phone_no    | string | ✅       | E.164 format: `+14155552671`      |
| photo       | file   | ✅       | JPEG/PNG/WEBP, max 5 MB           |
| team_name   | string | ❌       |                                   |
| role        | string | ❌       |                                   |

**Example (curl):**
```bash
curl -X POST http://localhost:8000/api/v1/users/ \
  -F "name=Alice Smith" \
  -F "business=Acme Corp" \
  -F "category=Technology" \
  -F "phone_no=+14155552671" \
  -F "team_name=Engineering" \
  -F "role=Developer" \
  -F "photo=@/path/to/photo.jpg"
```

---

### `GET /api/v1/users/`
List all users with pagination.

| Query Param | Default | Range   |
|-------------|---------|---------|
| page        | 1       | ≥ 1     |
| page_size   | 20      | 1–100   |

```bash
curl "http://localhost:8000/api/v1/users/?page=1&page_size=10"
```

---

### `GET /api/v1/users/{id}`
Fetch a single user by UUID.

```bash
curl http://localhost:8000/api/v1/users/550e8400-e29b-41d4-a716-446655440000
```

---

### `DELETE /api/v1/users/{id}`
Delete a user and remove their photo from MinIO.

```bash
curl -X DELETE http://localhost:8000/api/v1/users/550e8400-e29b-41d4-a716-446655440000
```

---

### `GET /health`
Health check endpoint.

```bash
curl http://localhost:8000/health
# {"status":"ok","app":"Form Submission API"}
```

---

## Running Tests

```bash
# Activate your venv first
pytest tests/ -v
```

Tests use mocked DB sessions and MinIO calls — no live services required.

---

## Environment Variables

| Variable           | Default            | Description                          |
|--------------------|--------------------|--------------------------------------|
| `POSTGRES_HOST`    | localhost          | PostgreSQL host                      |
| `POSTGRES_PORT`    | 5432               | PostgreSQL port                      |
| `POSTGRES_USER`    | postgres           | PostgreSQL username                  |
| `POSTGRES_PASSWORD`| postgres           | PostgreSQL password                  |
| `POSTGRES_DB`      | formdb             | Database name                        |
| `MINIO_ENDPOINT`   | localhost:9000     | MinIO S3 API endpoint                |
| `MINIO_ACCESS_KEY` | minioadmin         | MinIO access key                     |
| `MINIO_SECRET_KEY` | minioadmin         | MinIO secret key                     |
| `MINIO_BUCKET`     | user-photos        | Bucket name (auto-created)           |
| `MINIO_USE_SSL`    | false              | Enable TLS for MinIO                 |
| `MINIO_PUBLIC_URL` | http://localhost:9000 | Base URL embedded in `photo_url`  |
| `MAX_FILE_SIZE_MB` | 5                  | Max upload size in MB                |
| `DEBUG`            | false              | Enable SQLAlchemy query logging      |
| `ALLOWED_ORIGINS`  | ["*"]              | CORS allowed origins                 |

---

## Alembic Commands

```bash
# Apply all migrations
alembic upgrade head

# Rollback last migration
alembic downgrade -1

# Auto-generate a new migration after model changes
alembic revision --autogenerate -m "add column X"

# Show current migration state
alembic current
```

---

## Security Notes

- File uploads are validated by MIME type (`image/jpeg`, `image/png`, `image/webp`)
- File size is capped at `MAX_FILE_SIZE_MB` (default 5 MB)
- All IDs and filenames use UUIDs — no sequential/predictable keys
- Phone numbers are validated against E.164-style regex
- Input whitespace is stripped; empty strings are rejected
- DB transactions are rolled back on error; uploaded images are cleaned up on DB failure
- CORS origins are configurable via `ALLOWED_ORIGINS`
