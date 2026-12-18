# Zerodha Clone

A full-stack Zerodha-inspired stock trading web application built using React.js, Node.js, Express.js, and MongoDB.

## Live Project Links

- **Frontend Website:** https://zerodha-clone-kohl.vercel.app/
- **Trading Dashboard:** https://zerodha-clone-dashboard-beta.vercel.app/
- **Backend API:** https://zerodha-clone-q8cd.onrender.com

## About the Project

This project is a clone of the Zerodha trading platform, developed to practice full-stack web development. It includes a responsive landing website, user authentication, and a trading dashboard.

## Features

- Responsive landing page
- User Signup and Login
- User Authentication using Passport.js
- Session-based authentication
- Protected Dashboard Routes
- Trading Dashboard UI
- Holdings, Positions, and Orders sections
- MongoDB database integration
- Separate Frontend, Dashboard, and Backend
- Frontend and backend API integration

## Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Bootstrap
- React Router

**Dashboard**
- React.js
- Material UI
- Chart.js
- Axios

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- Passport.js
- Express Session

**Tools**
- Git
- GitHub
- VS Code
- Postman
- Vercel
- Render

## Project Structure

```text
Zerodha-Clone/
│
├── frontend/
│   ├── public/
│   ├── src/
│   └── package.json
│
├── dashboard/
│   ├── public/
│   ├── src/
│   └── package.json
│
├── backend/
│   ├── model/
│   ├── schemas/
│   ├── index.js
│   └── package.json
│
└── .gitignore
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/astha259/zerodha_clone.git
```

### 2. Navigate to the Project Folder

```bash
cd zerodha_clone
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
MONGODB_URI=your_mongodb_connection_string
SESSION_SECRET=your_session_secret
```

Use your own MongoDB connection string and session secret. Never upload your `.env` file to GitHub.

### 4. Start Backend

```bash
npm start
```

### 5. Start Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm start
```

### 6. Start Dashboard

Open another terminal:

```bash
cd dashboard
npm install
npm start
```

## Deployment

- Frontend and Dashboard deployed using Vercel.
- Backend deployed using Render.
- MongoDB used for database management.

## Learning Outcomes

- Understanding React components and routing
- Building responsive user interfaces
- Implementing user authentication
- Working with REST APIs
- Connecting Node.js with MongoDB
- Understanding frontend and backend integration
- Using Git and GitHub for version control
- Deploying full-stack applications

## Disclaimer

This project is created for educational and learning purposes only. It is not affiliated with or endorsed by Zerodha. It is not a real trading platform and does not provide actual stock trading services.

## Author

**Astha Bharti**

GitHub: https://github.com/astha259