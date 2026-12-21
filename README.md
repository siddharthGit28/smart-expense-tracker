# Smart Expense Tracker

A JavaScript expense-tracking application with a React client and an Express server.

## MongoDB setup

Install and start MongoDB Community Server locally, or use a MongoDB-compatible URI.
Copy `server/.env.example` to `server/.env` and set `MONGODB_URI` to your connection
string. The example uses `mongodb://127.0.0.1:27017/smart-expense-tracker`. Keep
credentials private; `.env` files are ignored by Git.

## Getting started

Install dependencies in each application:

```bash
npm --prefix client install
npm --prefix server install
```

For the frontend, copy `client/.env.example` to `client/.env` to override the
backend URL. By default, the client connects to `http://localhost:5000/api`.
Start MongoDB and the backend first, then start the client in a separate terminal.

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

The server connects to MongoDB before listening on port `5000` by default. It exposes
`GET /api/health` and these expense endpoints:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/expenses` | List expenses |
| POST | `/api/expenses` | Create an expense |
| GET | `/api/expenses/:id` | Get one expense |
| PUT | `/api/expenses/:id` | Replace an expense |
| DELETE | `/api/expenses/:id` | Delete an expense |

Expenses require `title`, positive numeric `amount`, `category`, and `expenseDate`.
`description` is optional; creation and update timestamps are managed by the server.
