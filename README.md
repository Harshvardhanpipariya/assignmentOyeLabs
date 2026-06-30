# Installation

## Clone the Repository

```bash
git clone <repository-url>
```


Install all dependencies

```bash
npm install
```

---

# Project Structure

```text
Assignment/
│
├── src/
│   │
│   ├── config/
│   │     └── database.js
│   │
│   ├── controllers/
│   │     ├── auth.controller.js
│   │     └── user.controller.js
│   │
│   ├── middleware/
│   │     ├── auth.middleware.js
│   │     ├── validate.middleware.js
│   │     ├── error.middleware.js
│   │     └── notFound.middleware.js
│   │
│   ├── models/
│   │     ├── index.js
│   │     └── user.model.js
│   │
│   ├── routes/
│   │     ├── auth.routes.js
│   │     └── user.routes.js
│   │
│   ├── services/
│   │     ├── auth.service.js
│   │     └── user.service.js
│   │
│   ├── utils/
│   │     ├── ApiError.js
│   │     └── response.js
│   │
│   ├── app.js
│   └── server.js
│
├── tests/
│     └── user.test.js
│
├── .env
├── package.json
└── README.md
```

---

# Environment Variables

Create a `.env` file in the project root.

```env
PORT=5000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=postgres
DB_USER=postgres
DB_PASSWORD=your_password

JWT_SECRET=mySuperSecretKey123
JWT_EXPIRES_IN=1d
```

---

# Running the Application

Development Mode

```bash
npm run dev
```

Production Mode

```bash
npm start
```

Run Unit Tests

```bash
npm test
```

---

# Complete API Documentation

## Base URL

```text
http://localhost:5000
```

---

# Authentication APIs

## Register User

**Endpoint**

```http
POST http://localhost:5000/auth/register
```

### Request Body

```json
{
    "name":"John Doe",
    "email":"john@gmail.com",
    "password":"Password@123"
}
```

### Success Response

```json
{
    "success": true,
    "message": "User registered successfully",
    "data": {
        "id": 1,
        "name": "John Doe",
        "email": "john@gmail.com"
    }
}
```

---

## Login User

**Endpoint**

```http
POST http://localhost:5000/auth/login
```

### Request Body

```json
{
    "email":"john@gmail.com",
    "password":"Password@123"
}
```

### Success Response

```json
{
    "success": true,
    "message": "Login successful",
    "data": {
        "user": {
            "id": 1,
            "name": "John Doe",
            "email": "john@gmail.com"
        },
        "token": "JWT_TOKEN"
    }
}
```

---

# User APIs (Protected)

All User APIs require JWT Authentication.

Include the following header in every request.

```text
Authorization: Bearer <JWT_TOKEN>
```

---

## Get All Users

**Endpoint**

```http
GET http://localhost:5000/users
```

### Pagination

```http
GET http://localhost:5000/users?page=1&limit=5
```

### Success Response

```json
{
    "success": true,
    "message": "Users fetched successfully",
    "data": {
        "totalUsers": 20,
        "totalPages": 4,
        "currentPage": 1,
        "users": [
            {
                "id": 1,
                "name": "John Doe",
                "email": "john@gmail.com"
            }
        ]
    }
}
```

---

## Get User By ID

**Endpoint**

```http
GET http://localhost:5000/users/1
```

### Success Response

```json
{
    "success": true,
    "message": "User fetched successfully",
    "data": {
        "id": 1,
        "name": "John Doe",
        "email": "john@gmail.com"
    }
}
```

---

## Create User

**Endpoint**

```http
POST http://localhost:5000/users
```

### Request Body

```json
{
    "name":"Alice Johnson",
    "email":"alice@example.com",
    "password":"Alice@123"
}
```

### Success Response

```json
{
    "success": true,
    "message": "User created successfully",
    "data": {
        "id": 2,
        "name": "Alice Johnson",
        "email": "alice@example.com"
    }
}
```

---

## Update User

**Endpoint**

```http
PUT http://localhost:5000/users/2
```

### Request Body

```json
{
    "name":"Alice Updated",
    "email":"alice.updated@example.com",
    "password":"NewPassword@123"
}
```

### Success Response

```json
{
    "success": true,
    "message": "User updated successfully",
    "data": {
        "id": 2,
        "name": "Alice Updated",
        "email": "alice.updated@example.com"
    }
}
```

---

## Delete User

**Endpoint**

```http
DELETE http://localhost:5000/users/2
```

### Success Response

```json
{
    "success": true,
    "message": "User deleted successfully"
}
```

---

# JWT Authentication

The project uses JSON Web Tokens (JWT) to secure all User APIs.

### Authentication Flow

```text
Register User
      │
      ▼
POST /auth/register
      │
      ▼
User Created
      │
      ▼
POST /auth/login
      │
      ▼
Receive JWT Token
      │
      ▼
Add Header

Authorization: Bearer <JWT_TOKEN>

      │
      ▼
Access Protected APIs
```

Protected APIs

- GET /users
- GET /users/:id
- POST /users
- PUT /users/:id
- DELETE /users/:id

---

# Pagination

Pagination is supported on the **Get All Users** endpoint.

Example

```http
GET http://localhost:5000/users?page=2&limit=5
```

### Query Parameters

| Parameter | Description | Default |
|-----------|-------------|---------|
| page | Current Page | 1 |
| limit | Number of Records | 10 |

Example Response

```json
{
    "success": true,
    "message": "Users fetched successfully",
    "data": {
        "totalUsers": 20,
        "totalPages": 4,
        "currentPage": 2,
        "users": []
    }
}
```

---

# Testing

This project uses:

- Jest
- Supertest

Run all tests

```bash
npm test
```

### Test Coverage

- User Registration
- User Login
- Get All Users
- Get User By ID
- Create User
- Update User
- Delete User
- Pagination
- JWT Authentication

---

# Error Handling

The application implements centralized error handling.

### Common Status Codes

| Status Code | Description |
|--------------|-------------|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 404 | Resource Not Found |
| 500 | Internal Server Error |

Example Error Response

```json
{
    "success": false,
    "message": "User not found"
}
```

---

# Project Architecture

The project follows a layered architecture.

```text
Client
   │
   ▼
Routes
   │
   ▼
Authentication Middleware
   │
   ▼
Validation Middleware
   │
   ▼
Controller Layer
   │
   ▼
Service Layer
   │
   ▼
Model Layer (Sequelize)
   │
   ▼
PostgreSQL Database
```

---

# Dependencies

### Production Dependencies

- Express.js
- Sequelize
- PostgreSQL (pg)
- pg-hstore
- dotenv
- cors
- bcrypt
- jsonwebtoken
- express-validator

### Development Dependencies

- Jest
- Supertest
- Nodemon

---

# Available Scripts

Install Dependencies

```bash
npm install
```

Run Development Server

```bash
npm run dev
```

Run Production Server

```bash
npm start
```

Execute Tests

```bash
npm test
```