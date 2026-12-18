# Zerodha Clone – Dashboard

A responsive trading dashboard inspired by the Zerodha Kite platform, built using React.js.

## Live Demo

- **Dashboard:** https://zerodha-clone-dashboard-beta.vercel.app/
- **Frontend Website:** https://zerodha-clone-kohl.vercel.app/
- **Backend API:** https://zerodha-clone-q8cd.onrender.com

## About

This project is the dashboard part of my Zerodha Clone. It provides an interactive interface to view holdings, positions, orders, and stock market-related information.

The dashboard is connected to a Node.js and Express.js backend with MongoDB for data storage and user authentication.

## Features

- User Login Authentication
- Protected Dashboard Routes
- Holdings Section
- Positions Section
- Orders Section
- Watchlist Interface
- Buy Order Functionality
- Logout Functionality
- Backend API Integration
- Responsive User Interface

## Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- Material UI
- Bootstrap
- Axios
- React Router
- Chart.js
- Node.js
- Express.js
- MongoDB

## Project Structure

```text
dashboard/
├── public/
├── src/
│   ├── components/
│   │   ├── Apps.js
│   │   ├── Dashboard.js
│   │   ├── Holdings.js
│   │   ├── Orders.js
│   │   ├── Positions.js
│   │   ├── WatchList.js
│   │   ├── Menu.js
│   │   ├── TopBar.js
│   │   └── ProtectedRoute.js
│   ├── index.js
│   └── App.js
├── package.json
└── README.md
```

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/astha259/zerodha_clone.git
```

2. Navigate to the dashboard folder:

```bash
cd zerodha_clone/dashboard
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm start
```

The dashboard will run locally at:

```text
http://localhost:3001
```

## Backend Integration

The dashboard communicates with the backend API for authentication and dashboard data.

Backend URL:

https://zerodha-clone-q8cd.onrender.com

## Disclaimer

This is an educational project created for learning and practice purposes. It is not affiliated with Zerodha and does not provide real stock trading or investment services.

## Author

**Astha Bharti**

GitHub: https://github.com/astha259