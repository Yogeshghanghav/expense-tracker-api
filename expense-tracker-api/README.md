# Smart Expense Tracker API

A simple REST API built with Node.js and Express for managing personal expenses using a local JSON file.

## Features

- Add an expense
- View all expenses
- Filter expenses by category
- View expense summary
- Delete an expense
- Input validation
- JSON error handling
- Jest test cases

## Project Structure

```
src/
 ├── controllers/
 ├── routes/
 ├── services/
 ├── middleware/
 ├── data/
 ├── app.js
 └── server.js

tests/
README.md
AI_NOTES.md
```

## Installation

```bash
npm install
```

## Run the Server

```bash
npm run dev
```

## Run Tests

```bash
npm test
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /health | Health Check |
| POST | /expenses | Add Expense |
| GET | /expenses | Get All Expenses |
| GET | /expenses?category=Food | Filter by Category |
| GET | /expenses/category/:category | Filter by Category (Path Parameter) |
| GET | /expenses/summary | Expense Summary |
| DELETE | /expenses/:id | Delete Expense |

## Sample Request

POST /expenses

```json
{
  "title": "Coffee",
  "amount": 100,
  "category": "Food",
  "date": "2026-08-01"
}
```

## Sample Response

```json
{
  "success": true,
  "data": {
    "id": "generated-id",
    "title": "Coffee",
    "amount": 100,
    "category": "Food",
    "date": "2026-08-01"
  }
}
```