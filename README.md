# Education Platform

A full-stack education technology platform for managing children's educational information, featuring a React frontend and Spring Boot backend.

## Project Structure

- `/client` - Frontend application (React + TypeScript + Vite)
- `/server` - Backend application (Spring Boot)

## Frontend Tech Stack

- React
- TypeScript
- Vite
- shadcn/ui
- Tailwind CSS
- React Router
- Axios

## Backend Tech Stack

- Spring Boot
- Spring Security
- Spring Data JPA
- PostgreSQL
- JWT Authentication

## Getting Started

### Frontend Setup

```bash
# Navigate to frontend directory
cd client

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend server will run at http://localhost:8080

### Backend Setup

```bash
# Navigate to backend directory
cd server

# Build the project with Maven
./mvnw clean install

# Run the Spring Boot application
./mvnw spring-boot:run
```

The backend API will run at http://localhost:8081

## Database Design

### Entity Relationship Diagram

```
┌─────────────────┐         ┌─────────────────┐
│      Users      │         │     Children    │
├─────────────────┤         ├─────────────────┤
│ id (PK)         │◄────────┤ id (PK)         │
│ name            │         │ user_id (FK)    │
│ email           │         │ name            │
│ phone_number    │         │ age             │
│ password        │         │ gender          │
│ wechat_id       │         │ residence       │
│ is_wechat_only  │         │ education_bg    │
│ created_at      │         │ education_goal  │
│ updated_at      │         │ created_at      │
└─────────────────┘         │ updated_at      │
        │                  └─────────────────┘
        │                          ▲
        │                          │
        └────────── One-to-Many ───┘
        (One user can have multiple children)
```

## API Endpoints

### Authentication API

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - User login
- `GET /api/auth/test` - Test authentication API

### Children Management API

- `GET /api/children` - Get all children for current user
- `GET /api/children/{id}` - Get specific child information
- `POST /api/children` - Create new child record
- `PUT /api/children/{id}` - Update child information
- `DELETE /api/children/{id}` - Delete child record


