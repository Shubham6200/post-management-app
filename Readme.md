# Post Management App

This workspace contains a small Post Management app with a FastAPI backend and a Vite + React (TypeScript) frontend.

Structure

- `backend/` — FastAPI backend (in-memory storage)
  - `app/main.py` — FastAPI application
  - `main.py` — imports `app` to keep uvicorn command compatible
  - `requirements.txt`
- `frontend/` — Vite + React + TypeScript frontend

Quick start

1. Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` for the frontend; the frontend calls the backend on `http://localhost:8000`.

# Post Management App

## Tech Stack

## Backend

FastAPI

## Frontend

React + TypeScript + Vite

## Storage

In-memory list

## Features

✔ View Posts

✔ Create Post

✔ Delete Post

✔ Loading State

✔ Error Handling

✔ Responsive UI

Project Structure

backend/

frontend/

Installation

Backend

cd backend

pip install -r requirements.txt

uvicorn app.main:app --reload

Frontend

cd frontend

npm install

npm run dev

Backend URL

http://localhost:8000

Swagger

http://localhost:8000/docs

Frontend

http://localhost:5173
