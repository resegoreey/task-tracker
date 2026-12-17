# Task Tracker

A simple full-stack task management application built with Python, FastAPI and PostgreSQL. The application allows users to create, manage, update and track tasks through a clean web interface.

The project demonstrates backend development, REST API integration, relational database management, containerisation and continuous integration using GitHub Actions.

![CI](https://github.com/resegoreey/task-tracker/actions/workflows/ci.yml/badge.svg)

## Application Preview

![Task Tracker Dashboard](docs/screenshots/task-tracker-dashboard.png)

## Project Overview

Task Tracker is a containerised web application consisting of a frontend, a FastAPI backend and a PostgreSQL database.

### Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive layout |
| JavaScript | Frontend functionality and API requests |
| Python | Backend development |
| FastAPI | REST API |
| PostgreSQL | Relational database |
| Docker | Application containerisation |
| Docker Compose | Multi-container orchestration |
| GitHub Actions | Continuous Integration |

## Application Features

- Create new tasks.
- View all saved tasks.
- Update task information and status.
- Delete tasks.
- Filter tasks by status.
- Track task statistics.
- Persist application data using PostgreSQL.

## Application Architecture

The application uses three main components:

1. Frontend – HTML, CSS and JavaScript.
2. Backend – Python and FastAPI.
3. Database – PostgreSQL.

Docker Compose manages the application containers and creates a private network that allows the backend to communicate with the database.

## Getting Started

### Prerequisites

- Docker
- Docker Compose
- Git

### Clone the repository

```bash
git clone https://github.com/resegoreey/task-tracker.git
cd task-tracker
```

### Start the application

```bash
docker compose up --build
```

### Access the application

- Application: http://localhost:8001
- API documentation: http://localhost:8001/docs
- Health check: http://localhost:8001/api/health

### Stop the application

```bash
docker compose down
```

## Docker Configuration

The application uses Docker Compose to manage two services:

- **web:** Runs the FastAPI application.
- **db:** Runs the PostgreSQL database.

Both services communicate through a custom Docker bridge network.

The backend connects to PostgreSQL using the database service name `db` rather than a hardcoded IP address.

A named Docker volume is used to persist database data between container restarts.

## CI Pipeline

GitHub Actions is used to automate basic checks whenever code is pushed to the main branch or a pull request is created.

The current workflow:

1. Checks out the repository.
2. Sets up Python.
3. Installs project dependencies.
4. Checks Python files for syntax errors.

## Project Structure

```text
task-tracker/
│
├── app/
│   ├── __init__.py
│   ├── database.py
│   ├── main.py
│   ├── models.py
│   └── schemas.py
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── Dockerfile
├── docker-compose.yml
├── requirements.txt
├── .gitignore
└── README.md
```

## Future Improvements

- Automated API testing.
- User authentication.
- Task deadlines.
- Task search functionality.
- Database migrations.
- Cloud deployment.

## Author

Developed as a personal portfolio project to demonstrate practical experience with full-stack development, Python APIs, PostgreSQL, Docker and CI workflows.