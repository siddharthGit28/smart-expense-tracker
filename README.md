# Smart Expense Tracker

A JavaScript expense-tracking application with a React client and an Express server.

## Getting started

Install dependencies in each application:

```bash
npm --prefix client install
npm --prefix server install
```

Run the frontend in one terminal:

```bash
cd client
npm run dev
```

Run the backend in another terminal:

```bash
cd server
npm run dev
```

The server listens on port `5000` by default and exposes `GET /api/health`.
