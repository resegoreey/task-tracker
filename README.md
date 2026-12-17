# Task Tracker

A small full-stack task management app built to practise the basics of frontend development, Python APIs, relational databases, Docker and GitHub Actions.

## Features

- Add a task with a title and description
- View all tasks
- Change a task between To do, In progress and Completed
- Filter tasks by status
- Delete tasks
- Store task data in PostgreSQL

## Tech stack

- HTML, CSS and vanilla JavaScript
- Python and FastAPI
- PostgreSQL
- Docker and Docker Compose
- GitHub Actions for a basic CI check

## Run with Docker Compose

You only need Docker and Docker Compose installed.

```bash
git clone https://github.com/YOUR-USERNAME/task-tracker.git
cd task-tracker
docker compose up --build
```

Open these URLs:

- App: http://localhost:8001
- API documentation: http://localhost:8001/docs
- Health check: http://localhost:8001/api/health

Stop the containers with `Ctrl+C`, or run `docker compose down`.

The database data is stored in a named Docker volume, so it remains when containers are stopped. To remove the database data as well, run `docker compose down -v`.

## How the containers communicate

Compose creates a private network named `task-network`. The FastAPI container connects to PostgreSQL using the service name `db`:

`postgresql://postgres:postgres@db:5432/tasktracker`

Inside the Docker network, `db` is the hostname. The browser accesses FastAPI through port `8000` on your computer.

## Run without Docker (optional)

Create a PostgreSQL database named `tasktracker`, then set `DATABASE_URL` to your local PostgreSQL connection string.

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

On Windows, activate the virtual environment with `.venv\\Scripts\\activate`.

## CI

The GitHub Actions workflow in `.github/workflows/ci.yml` runs on pushes and pull requests to `main`. It installs the Python requirements and checks the application files for Python syntax errors.

## Project structure

```text
task-tracker/
├── app/
│   ├── database.py
│   ├── main.py
│   ├── models.py
│   └── schemas.py
├── frontend/
│   ├── index.html
│   ├── script.js
│   └── style.css
├── .github/workflows/ci.yml
├── Dockerfile
├── docker-compose.yml
└── requirements.txt
```

<!-- ## Ideas for improvements

- Add automated API tests
- Add task due dates
- Add a search field
- Add user accounts and login
- Add database migrations

## Notes

This is a learning and portfolio project. The default database credentials are for local development only. Change them before deploying the application publicly. -->
