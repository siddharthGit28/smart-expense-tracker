# Smart Expense Tracker

A full-stack MERN application for managing personal expenses, tracking spending patterns, and viewing financial summaries through an interactive dashboard.

## Features

- Add, view, edit, and delete expenses.
- Store expense records in MongoDB.
- Interactive dashboard with summary cards.
- Category-wise spending breakdown.
- Monthly expense trends.
- Filter expenses by category and date.
- Input validation and error handling.
- Responsive React user interface.

## Tech Stack

**Frontend:** React, Vite, JavaScript, CSS  
**Backend:** Node.js, Express.js  
**Database:** MongoDB, Mongoose  
**Testing:** Node.js test runner, frontend tests  
**Development Tools:** VS Code, Code0, Git, GitHub

## Project Structure

```text
smart-expense-tracker/
├── client/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── index.css
│   └── test/
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── server.js
│   └── test/
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB Community Server or a MongoDB-compatible connection URI

### 1. Clone the repository

```bash
git clone https://github.com/siddharthGit28/smart-expense-tracker.git
cd smart-expense-tracker
```

### 2. Install dependencies

```bash
npm --prefix client install
npm --prefix server install
```

### 3. Configure MongoDB

Copy `server/.env.example` to `server/.env` and configure:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/smart-expense-tracker
PORT=5000
```

Keep credentials private. Never commit `.env` files.

### 4. Configure the frontend

Copy `client/.env.example` to `client/.env` if you need to override the backend API URL.

By default, the frontend connects to:

```text
http://localhost:5000/api
```

### 5. Run the application

Start the backend:

```bash
cd server
npm run dev
```

Start the frontend in a separate terminal:

```bash
cd client
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check server health |
| GET | `/api/expenses` | List expenses |
| POST | `/api/expenses` | Create an expense |
| GET | `/api/expenses/:id` | Get one expense |
| PUT | `/api/expenses/:id` | Update an expense |
| DELETE | `/api/expenses/:id` | Delete an expense |

Expenses require a title, positive numeric amount, category, and expense date. Description is optional.

## Testing

The following checks were run during development:

- Backend automated tests: 5/5 passed.
- Frontend automated tests: 4/4 passed.
- Vite production build: passed.

Run the tests using:

```bash
npm --prefix server test
npm --prefix client test
```

Build the frontend:

```bash
npm --prefix client run build
```

## Development with Code0

Code0, the AI development extension for VS Code, was used as a development assistant.

The following activities were completed with Code0 assistance:

1. **Project scaffolding:** Assisted with setting up the React/Vite frontend and Express backend. I independently checked the project structure and backend health endpoint.

2. **MongoDB integration and CRUD APIs:** Assisted with the Mongoose model, database connection, and expense API operations. I ran the backend tests and checked expense creation and retrieval.

3. **React dashboard development:** Assisted with building dashboard components and connecting the frontend to the backend. I ran the application and verified that adding expenses updated the dashboard.

4. **Frontend testing:** Assisted with frontend testing setup. I independently ran the frontend test suite and verified that all four tests passed.

5. **Build issue troubleshooting:** Assisted with resolving a React JSX runtime configuration issue using Vite configuration. I restarted the application, checked the dashboard, and verified the production build.

## AI-Assisted Development Experience

Code0 was used to assist with project scaffolding, implementation, debugging, and testing. I reviewed the generated changes, ran the application, executed automated tests, and independently verified key functionality.

This process helped me understand how AI-assisted development can support full-stack application development while keeping testing and verification part of the development workflow.

## Current Limitations

- The application currently requires a configured MongoDB database.
- User authentication and individual user accounts are not implemented.
- The application is designed as an expense-tracking project and is not a financial advisory service.

## Repository

[GitHub – Smart Expense Tracker](https://github.com/siddharthGit28/smart-expense-tracker)
