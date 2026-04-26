# 🚀 Task Manager Full Stack Project

## 📌 Project Description

This is a full-stack web application that provides user authentication and task management functionality.

Users can register, log in securely using JWT authentication, and perform CRUD operations on tasks. The application also supports role-based access (user/admin).

---

## 🛠️ Tech Stack

### Backend:

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT Authentication
* bcrypt (Password Hashing)

### Frontend:

* React.js
* Axios
* React Router

---

## 🔑 Features

### 🔐 Authentication

* User Registration
* User Login
* Password Hashing using bcrypt
* JWT Token-based Authentication

### 👥 Role-Based Access

* User Role
* Admin Role (restricted access)

### 📋 Task Management

* Create Task
* View Tasks
* Update Task
* Delete Task

### ⚙️ Other Features

* Protected Routes
* Error Handling
* Input Validation
* Clean Project Structure

---

## 📁 Project Structure

backend/

* config/
* controllers/
* middleware/
* models/
* routes/
* app.js
* server.js

frontend/

* pages/
* app.js

---

## ⚙️ Installation & Setup

### 1. Clone Repository

git clone https://github.com/vikash873/task-manager.git

---

### 2. Backend Setup

cd backend
npm install
npm run dev

---

### 3. Frontend Setup

cd frontend
npm install
npm start

---

## 🔐 API Endpoints

### Auth Routes

* POST /api/auth/register → Register user
* POST /api/auth/login → Login user

### Task Routes (Protected)

* GET /api/tasks → Get all tasks
* POST /api/tasks → Create task
* PUT /api/tasks/:id → Update task
* DELETE /api/tasks/:id → Delete task

---

## 🔑 Environment Variables

Create a `.env` file in backend folder and add:

MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key

---

## 📷 Screenshots

(Add screenshots of login, register, dashboard here)

---

## 🌍 Deployment

* Backend: Render / Railway
* Frontend: Vercel / Netlify

---

## 📈 Scalability Notes

* Can be extended into microservices architecture
* Redis can be added for caching
* Load balancing for high traffic
* Docker support for deployment

---

## 👨‍💻 Author

Vikash Kumar
