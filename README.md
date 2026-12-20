# QueryFlow – Natural Language to SQL

QueryFlow is a full-stack application that converts natural language questions into SQL queries using an AI-powered approach. It allows users to interact with a MySQL database without manually writing SQL.

## Features

- Convert plain-English questions into SQL queries.
- AI-powered SQL generation.
- React-based interactive user interface.
- Node.js and Express backend.
- MySQL database integration.
- Database schema inspection.
- SQL safety validation for read-only queries.
- Display query results in a structured table.
- Store recent query history.

## Technologies Used

**Frontend:** React.js, JavaScript, CSS, Vite

**Backend:** Node.js, Express.js

**Database:** MySQL

**AI Integration:** OpenAI-compatible API

## Project Structure

- `client/` – Frontend application
- `server/` – Backend API and SQL generation
- `database/` – Database schema and sample data

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/tanusha-kothagorla/QueryFlow.git
cd QueryFlow
```

### 2. Configure the database

```bash
mysql -u root -p < database/schema.sql
```

### 3. Start the backend

```bash
cd server
npm install
```

Create a `.env` file using `.env.example` and configure your database credentials and API key.

```bash
npm run dev
```

### 4. Start the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API status |
| GET | `/api/schema` | Retrieve database schema |
| POST | `/api/query` | Generate and execute SQL |

## Future Enhancements

- Improve SQL validation.
- Add user authentication.
- Deploy the application online.
- Add automated testing.
- Improve query performance and security.

## Author

**Tanusha Kothagorla**

GitHub: https://github.com/tanusha-kothagorla

