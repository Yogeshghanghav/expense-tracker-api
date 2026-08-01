# Smart Expense Tracker API

A REST API built using Node.js and Express to manage personal expenses with local JSON file storage.

## Features

- Add Expense
- View All Expenses
- Filter Expenses by Category
- Expense Summary
- Delete Expense
- Input Validation
- JSON Error Handling
- Jest Test Cases

## Technologies Used

- Node.js
- Express.js
- Jest
- Supertest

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
