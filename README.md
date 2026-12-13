# CampusCrew – Discover Events. Find Teammates. Build Together.

CampusCrew is a full-stack student collaboration platform designed to help students discover hackathons, workshops, and competitions while connecting with like-minded students to build teams and work on projects together.

## Problem Statement

Students often miss valuable opportunities because event information is scattered across different platforms. Finding teammates with complementary skills is also challenging.

CampusCrew brings event discovery and student collaboration together in one platform.

## Features

- **Event Discovery:** Browse hackathons, workshops, and competitions.
- **Event Search and Filtering:** Search events by title, location, and category.
- **Student Profiles:** View student details, skills, interests, and bios.
- **Find Teammates:** Discover students with similar interests and complementary skills.
- **Team Requests:** Send requests to connect and collaborate with other students.
- **Event Registration:** Access event registration links.
- **Responsive Interface:** User-friendly interface with a midnight blue and teal theme.

## Technology Stack

### Frontend
- React
- Vite
- JavaScript
- Tailwind CSS
- Lucide React

### Backend
- Python
- FastAPI
- SQLAlchemy
- SQLite
- Uvicorn

## Project Structure

```text
CampusCrew/
│
├── backend/
│   ├── main.py
│   ├── database.py
│   └── models.py
│
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── public/
├── requirements.txt
├── package.json
├── vite.config.js
├── index.html
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/ritu-4444/CampusCrew.git
cd CampusCrew
```

### 2. Frontend Setup

Install the dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Open the local URL shown in the terminal, usually:

```text
http://localhost:5173
```

### 3. Backend Setup

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install backend dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI server from the project root:

```bash
uvicorn main:app --reload --app-dir backend
```

Backend API:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

**Note:** Run the frontend and backend in separate terminals.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API welcome message |
| GET | `/health` | Health check |
| GET | `/events` | Retrieve events |
| POST | `/events` | Create an event |
| GET | `/students` | Retrieve student profiles |
| POST | `/students` | Create a student profile |
| GET | `/team-requests` | Retrieve team requests |
| POST | `/team-requests` | Create a team request |

## Database

CampusCrew uses SQLite with SQLAlchemy ORM to store event information, student profiles, and team requests.

## Project Status

- Frontend development completed.
- FastAPI backend implemented.
- SQLite database integration implemented.
- Frontend and backend integration in progress.
- Deployment pending.



---

*CampusCrew – Discover opportunities, connect with people, and build something together.*
