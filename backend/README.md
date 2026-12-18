# Zerodha Clone – Backend

A REST API backend for a Zerodha-inspired trading dashboard, built using Node.js, Express.js, and MongoDB.

## Live API

https://zerodha-clone-q8cd.onrender.com

## Features

- User Signup
- User Login and Authentication
- Session Management using Passport.js
- Protected API Routes
- User Logout
- Fetch Holdings
- Fetch Positions
- Create New Orders
- MongoDB Database Integration
- CORS Configuration

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- Passport.js
- Passport Local
- Express Session
- Axios
- CORS

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/astha259/zerodha_clone.git
```

2. Navigate to the backend folder:

```bash
cd zerodha_clone/backend
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file inside the backend folder:

```env
MONGODB_URI=your_mongodb_connection_string
SESSION_SECRET=your_session_secret
```

Never upload your actual `.env` file or database credentials to GitHub.

5. Start the backend server:

```bash
npm start
```

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /signup | Register a user |
| POST | /login | Login a user |
| GET | /checkAuth | Check authentication |
| POST | /logout | Logout a user |
| GET | /allHoldings | Fetch holdings |
| GET | /allPositions | Fetch positions |
| POST | /newOrder | Create a new order |

## Frontend and Dashboard

- Frontend: https://zerodha-clone-kohl.vercel.app/
- Dashboard: https://zerodha-clone-dashboard-beta.vercel.app/

## Disclaimer

This is an educational project created for learning and practice purposes. It is not affiliated with Zerodha and does not provide real stock trading or investment services.

## Author

**Astha Bharti**

GitHub: https://github.com/astha259