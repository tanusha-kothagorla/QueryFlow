# QueryFlow — Natural Language to SQL

A portfolio-ready MVP that converts a user's plain-English question into a read-only SQL query, validates it, runs it against a MySQL database, and displays the result.

## Features
- React UI for natural-language questions and query results
- Express API
- LLM integration through an OpenAI-compatible chat-completions endpoint
- Database schema introspection to ground SQL generation
- SQL safety checks: only a single `SELECT` query is accepted
- Query history stored in browser local storage
- Example MySQL schema and seed data

> This is a newly created MVP implementation based on the project description in the resume. It is not evidence that this exact code was previously developed or deployed.

## Requirements
- Node.js 18+
- MySQL 8+
- An API key for an OpenAI-compatible LLM endpoint

## Setup

### 1. Database
Create a database and load the sample schema:

```bash
mysql -u root -p < database/schema.sql
```

### 2. Backend
```bash
cd server
cp .env.example .env
npm install
npm run dev
```
Fill in `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `LLM_API_KEY`, and optionally `LLM_MODEL` in `server/.env`.

### 3. Frontend
In another terminal:
```bash
cd client
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally http://localhost:5173).

## API
- `GET /api/health` — service health
- `GET /api/schema` — database tables and columns
- `POST /api/query` — `{ "question": "Which products are low in stock?" }`

## Safety notes
- The API rejects statements other than a single `SELECT`.
- The database account should be read-only in real deployments.
- Never commit `.env` files or API keys.
- LLM-generated SQL must be reviewed before use in production.
