# Task Manager API

Backend built with FastAPI and MySQL.

Features:
- User Registration & Login
- JWT Authentication
- Role Based Access (Admin/User)
- CRUD Tasks API
- API Versioning
- Swagger Documentation

Tech Stack
- FastAPI
- MySQL
- SQLAlchemy
- JWT
- Passlib

Run

pip install -r requirements.txt
uvicorn app.main:app --reload

API Docs
http://localhost:8000/docs

Frontend
- React
- Axios

Project Structure

backend/
 ├── app/
 │   ├── main.py
 │   ├── models/
 │   ├── schemas/
 │   ├── routes/
 │   ├── services/
 │   └── database.py
 ├── requirements.txt

Main Endpoints

Auth
POST /api/v1/auth/register
POST /api/v1/auth/login

Tasks
GET /api/v1/tasks
POST /api/v1/tasks
PUT /api/v1/tasks/{id}
DELETE /api/v1/tasks/{id}

Author
Vishal Kumar