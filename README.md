# demo-app

A simple full-stack demo application with a FastAPI backend and a React + Vite + Tailwind frontend.

## Project structure

```
demo-app/
├── backend/    # FastAPI backend
└── frontend/   # React + Vite + Tailwind frontend
```

## Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload
```

## Frontend

```bash
cd frontend
npm install
npm run dev
```
