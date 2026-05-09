# Authentication & Authorization Backend

## Overview
This backend provides secure authentication and authorization for a learning platform using Node.js, Express, MongoDB, JWT, and bcrypt.

## Setup
1. Copy `auth-system/.env.example` to `auth-system/.env`
2. Update `MONGO_URI` and `JWT_SECRET`
3. Install dependencies from the project root:
   ```bash
   npm install
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

## API Endpoints

### Register
- URL: `POST /api/auth/register`
- Body:
  ```json
  {
    "name": "Alice",
    "email": "alice@example.com",
    "password": "securePassword",
    "role": "student"
  }
  ```
- Response: user object and token

### Login
- URL: `POST /api/auth/login`
- Body:
  ```json
  {
    "email": "alice@example.com",
    "password": "securePassword"
  }
  ```
- Response: user object and token

### Get current profile
- URL: `GET /api/users/me`
- Header: `Authorization: Bearer <token>`

### Update own profile
- URL: `PATCH /api/users/me`
- Header: `Authorization: Bearer <token>`
- Body example:
  ```json
  {
    "name": "Alice Updated",
    "password": "newPassword"
  }
  ```

### Get all users (admin only)
- URL: `GET /api/users`
- Header: `Authorization: Bearer <token>`

### Get user by ID
- URL: `GET /api/users/:id`
- Header: `Authorization: Bearer <token>`
- Access rules: admin or same user

### Delete user (admin only)
- URL: `DELETE /api/users/:id`
- Header: `Authorization: Bearer <token>`

## Notes
- Passwords are hashed before storage.
- JWT is required for protected routes.
- Admins can read and delete any user.
- Students can only read/update their own profile.
