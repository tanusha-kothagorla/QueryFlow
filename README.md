# QueryFlow — Natural Language to SQL

QueryFlow is a full-stack demo that turns plain-English questions into read-only MySQL queries using an OpenAI-compatible chat-completions API.

## Requirements
- Node.js 18 or newer (includes `npm`)
- MySQL 8.x
- An API key for an OpenAI-compatible LLM endpoint

## Project structure
```text
QueryFlow/
├── client/                 # React + Vite frontend
├── server/                 # Express API
├── database/schema.sql     # Demo database and sample data
├── .gitignore
└── README.md
```

## 1. Create the database
Start MySQL, then run this from the project root:
```bash
mysql -u root -p < database/schema.sql
```
This creates the `queryflow` database and sample `products` and `orders` tables.

If the `mysql` command is not recognized, open MySQL Workbench, connect to your local server, open `database/schema.sql`, and execute the script.

## 2. Configure the backend
Open a terminal in the project folder:
```bash
cd server
npm install
```
Copy `.env.example` to `.env`, then edit `.env` with your own local MySQL password and LLM API key. Never upload `.env` or share your API key.

Windows PowerShell:
```powershell
Copy-Item .env.example .env
```

Example `.env` values:
```env
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=queryflow
LLM_API_KEY=your_private_api_key
LLM_BASE_URL=https://api.openai.com/v1
LLM_MODEL=gpt-4o-mini
```

Start the backend:
```bash
npm run dev
```
Check `http://localhost:5000/api/health` in your browser. It should return a small JSON status response.

## 3. Start the frontend
Open a **second** terminal in the project folder:
```bash
cd client
npm install
npm run dev
```
Open the local URL Vite prints, usually `http://localhost:5173`.

## 4. Try it
Try questions such as:
- Which products have fewer than 10 items in stock?
- Show total orders by status.
- List the five most expensive products.

The backend needs MySQL and a valid LLM API key for `/api/query` to work. The frontend can load without them, but database schema and query features will show an error or remain unavailable until the services are configured.

## API
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Backend health check |
| GET | `/api/schema` | Read the current database schema |
| POST | `/api/query` | Generate and execute one read-only query |

## Safety note
This is a learning/portfolio demo, not a production database security layer. Review generated SQL before relying on it. Use a dedicated MySQL account with read-only permissions; do not connect this demo to sensitive or production data.
