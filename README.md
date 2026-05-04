### Task Manager App (MERN Stack)

## 1. Project Description

This application helps users manage daily tasks efficiently.
It is designed for individuals and teams to organize their work.
Built using MongoDB, Express.js, React.js, and Node.js.

## 2. Tech Stack

* MongoDB
* Express.js
* React.js
* Node.js
* Axios
* JWT
* Bootstrap

## 3. Core Features

* User Authentication
* Role-Based Access Control
* Task CRUD Operations
* Admin User Management
* Filtering, Sorting, Pagination
* Protected Routes

## 4. Roles & Permissions

| Feature      | User | Admin |
| ------------ | ---- | ----- |
| View Tasks   | ✓    | ✓     |
| Create Tasks | ✓    | ✓     |
| Delete Tasks | ✓    | ✓     |
| Manage Users | ✗    | ✓     |

## 5. Folder Structure

```
task-manager-mern/
├── backend/
├── frontend/
└── README.md
```

## 6. Local Setup Instructions

### Backend Setup

1. Go to backend folder:

```
cd backend
```

2. Install dependencies:

```
npm install
```

3. Create `.env` file:

```
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

4. Run server:

```
npm start
```

Backend URL: http://localhost:5000

---

### Frontend Setup

1. Go to frontend folder:

```
cd frontend
```

2. Install dependencies:

```
npm install
```

3. Run app:

```
npm start
```

Frontend URL: http://localhost:3000

---

## 7. Authentication Flow

1. User logs in using email and password
2. Backend verifies credentials
3. JWT token is generated
4. Token is stored in frontend (localStorage)
5. Protected routes require token
6. Backend validates token for each request

---

## 8. API Overview

### Auth

* POST /auth/register
* POST /auth/login

### Tasks

* GET /tasks
* POST /tasks
* GET /tasks/:id
* PUT /tasks/:id
* DELETE /tasks/:id

### Users (Admin)

* GET /users
* POST /users
* PUT /users/:id
* DELETE /users/:id

---

## 9. Creating First Admin

1. Register a normal user
2. Open database (MongoDB)
3. Update user role to "admin"

---

## 10. Future Enhancements

* Notifications
* File uploads
* Real-time updates
