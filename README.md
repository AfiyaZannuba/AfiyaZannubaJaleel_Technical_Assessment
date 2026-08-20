# Technical Assessment — Junior Software Developer

## User Management & Fibonacci Application

A simple full-stack application built for the Junior Software Developer technical assessment.

The application includes:

- User authentication
- User management
- Search and pagination
- Add, edit, and delete users
- Protected application pages
- Fibonacci sequence generator
- MongoDB data storage
- REST API with Express.js
- React frontend

---

## Technology Stack

### Frontend

- React
- Vite
- React Router
- JavaScript
- CSS

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

---

## Project Structure

```text
user-management-assessment/
│
├── README.md
├── .gitignore
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── package.json
│   ├── package-lock.json
│   ├── seed.js
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── services/
    │   ├── App.jsx
    │   └── main.jsx
    ├── package.json
    └── package-lock.json

---

## Getting Started

Follow these steps after cloning the project from GitHub.

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd user-management-assessment
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Set up the backend environment

Create a `.env` file inside the `backend` folder if it does not already exist. Add the following values:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/user-management
JWT_SECRET=your_secure_secret_key
```

Notes:
- Use your own MongoDB connection string if you are using MongoDB Atlas.
- `MONGO_URI` must point to a running MongoDB database.
- `JWT_SECRET` can be any long random string.

### 4. Start MongoDB

Make sure MongoDB is running locally before starting the backend.

If you are using MongoDB Atlas, simply use your Atlas connection string in `MONGO_URI`.

### 5. Seed the default admin user (optional but recommended)

This creates an admin account for testing the application:

```bash
node seed.js
```

The default login details are:

- Email: `admin@example.com`
- Password: `Admin123`

### 6. Start the backend server

```bash
npm run dev
```

The API should run on:

- http://localhost:5000

### 7. Install and start the frontend

Open a new terminal window and run:

```bash
cd frontend
npm install
npm run dev
```

The frontend will start on:

- http://localhost:5173

### 8. Open the app in the browser

Visit:

```text
http://localhost:5173
```

Then log in with the seeded admin account or create a new user through the app.

---

## Useful Commands

### Backend

```bash
cd backend
npm run dev
```

### Frontend

```bash
cd frontend
npm run dev
npm run build
```

## Troubleshooting

- If the frontend cannot connect to the backend, make sure the backend is running on port `5000`.
- If MongoDB connection fails, check your `MONGO_URI` and confirm MongoDB is running.
- If login fails, ensure you ran `node seed.js` to create the default admin user.

---