# QueryFlow – Natural Language to SQL

QueryFlow is an AI-powered web application that converts natural-language questions into SQL queries and retrieves results from a MySQL database.

Users can ask questions in plain English without manually writing SQL queries.

## Features

- Convert natural-language questions into SQL queries.
- AI-powered SQL generation using an OpenAI-compatible API.
- Interactive React-based user interface.
- Node.js and Express backend.
- MySQL database integration.
- Automatic database schema inspection.
- Read-only SQL query validation.
- Display query results in structured tables.
- Store recent questions in browser history.

## Technologies Used

**Frontend:** React.js, JavaScript, CSS, Vite

**Backend:** Node.js, Express.js

**Database:** MySQL 8

**AI Integration:** OpenAI-compatible LLM API

## Project Structure

```text
QueryFlow/
│
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── style.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── src/
│   │   ├── index.js
│   │   ├── db.js
│   │   ├── llm.js
│   │   └── sqlSafety.js
│   ├── package.json
│   └── .env.example
│
├── database/
│   └── schema.sql
│
└── README.md
```

## Installation and Setup

### 1. Requirements

- Node.js 18 or newer
- MySQL 8
- An API key from a compatible LLM provider

### 2. Clone the Repository

```bash
git clone https://github.com/tanusha-kothagorla/QueryFlow.git
cd QueryFlow
```

### 3. Configure the Database

Start MySQL and execute:

```bash
mysql -u root -p < database/schema.sql
```

This creates the `queryflow` database with two tables:

- products
- orders

Sample records are included in the SQL file.

### 4. Configure and Start the Backend

```bash
cd server
npm install
```

Create a `.env` file using `.env.example`.

Configure your database credentials and LLM provider settings:

```env
PORT=5000
CLIENT_ORIGIN=http://localhost:5173

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=queryflow

LLM_API_KEY=your_private_api_key
LLM_BASE_URL=your_provider_api_endpoint
LLM_MODEL=your_supported_model
```

Never upload your actual `.env` file or expose API keys.

Start the backend:

```bash
npm run dev
```

Backend health check:

`http://localhost:5000/api/health`

### 5. Start the Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

### 6. Example Questions

- Which products have fewer than 10 items in stock?
- Show total orders by status.
- List the five most expensive products.
- Show each customer's order details.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/health | Check backend status |
| GET | /api/schema | Retrieve database schema |
| POST | /api/query | Generate and execute SQL |

## Security

- SQL queries are validated before execution.
- Only read-only SQL queries are permitted by the application.
- Database credentials and API keys must remain private.
- Use a dedicated database account with read-only permissions.

**Note:** QueryFlow is a learning and portfolio project. It should not be connected to sensitive production databases without additional security measures.

## Author

**Tanusha Kothagorla**

GitHub: https://github.com/tanusha-kothagorla

