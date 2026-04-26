# 🚀 Project Setup & Run Guide

## ✅ What I Fixed:
1. **Installed `react-router-dom`** - This was causing your blank page (missing routing library)
2. **Verified `.env` file** - MongoDB Atlas is configured ✅
3. **Verified all API routes** - Backend is properly set up ✅

## 🎯 How to Run Your Project:

### **Option 1: Run Both in Terminal (Recommended)**

**Terminal 1 - Start Backend:**
```bash
cd backend
npm install  # if you haven't already
npm run dev
# You should see: 🚀 Server running on port 5000
```

**Terminal 2 - Start Frontend:**
```bash
cd frontend-new
npm install  # if you haven't already (you just installed react-router-dom)
npm start
# This will open http://localhost:3000 automatically
```

---

### **Option 2: Run from Root (If you have concurrently)**

Add this to root `package.json` scripts:
```json
"scripts": {
  "dev": "nodemon server.js",
  "client": "npm start --prefix frontend-new",
  "server": "npm run dev --prefix backend",
  "start": "concurrently \"npm run server\" \"npm run client\""
}
```

Then run:
```bash
npm install concurrently
npm start
```

---

## 🔧 Required Environment:

### Backend (.env file):
```
MONGO_URI=mongodb+srv://vikash:Vikash%40123@cluster0.wwz4rh5.mongodb.net/taskdb
JWT_SECRET=secret
PORT=5000
```
✅ Already configured!

---

## ✨ Testing Login:

1. **Register a new user:**
   - Go to http://localhost:3000
   - Click on the login page (it should display now!)
   - Create an account first using the register endpoint or use Postman

2. **Or test with Postman:**
   ```
   POST http://localhost:5000/api/auth/register
   Body: { "name": "Test User", "email": "test@example.com", "password": "123456" }
   ```

3. **Login:**
   ```
   POST http://localhost:5000/api/auth/login
   Body: { "email": "test@example.com", "password": "123456" }
   ```

---

## 🐛 Troubleshooting:

| Issue | Solution |
|-------|----------|
| **Blank page still showing** | Hard refresh (Ctrl+Shift+R) and check browser console for errors |
| **Cannot connect to MongoDB** | Verify internet, IP whitelist on MongoDB Atlas, and MONGO_URI |
| **CORS errors** | Backend CORS is configured - should work on `http://localhost:3000` |
| **Login not working** | Check if backend is running on port 5000 |
| **Tasks not showing** | Make sure you're logged in and token is in localStorage |

---

## 📝 Project Structure Summary:

```
Backend (Port 5000):
- /api/auth/register - Register new user
- /api/auth/login - Login user
- /api/tasks - Get, Create, Update, Delete tasks

Frontend (Port 3000):
- / - Login page
- /dashboard - Task dashboard
```

---

**Your project should now work perfectly! 🎉**
