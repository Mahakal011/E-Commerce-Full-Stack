# 🛒 E-Commerce Backend

Backend API for the full-stack E-Commerce app.

- **Framework:** Node.js + Express
- **ORM:** Sequelize
- **Database:** SQLite (`database.sqlite`)
- **Auth:** JWT (`jsonwebtoken`) + bcrypt
- **Docs:** Swagger UI

## 📁 Project Structure

```
E-Commerce-backend/
├── app.js
├── config/
├── migrations/
├── models/
├── routes/
├── services/
├── utils/
└── database.sqlite
```

## ✅ Prerequisites

- Node.js (>= 16)
- npm (>= 8)

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Mahakal011/E-Commerce-backend.git
cd E-Commerce-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run database migrations

```bash
npx sequelize-cli db:migrate
```

### 4. Start the server

```bash
node app.js
```

- Server runs at: `http://localhost:8000`
- Swagger API docs: `http://localhost:8000/api-docs`

## ⚙️ Configuration

- **Port:** `config/config.js` → `config.API.PORT` (default: `8000`)
- **JWT secret:** `config/config.js` → `JWT_SECRET`
- **Database:** SQLite at `config/database.js` → `./database.sqlite`

## 📡 API Overview

- Products: `POST /product`, `POST /products`, `GET /product`, `PUT /product/:id`, `DELETE /product/:id`
- Users: `POST /user`, `POST /user/login`, `GET /user`, `GET /user/:id`
- Orders / Brands / Categories routes are mounted similarly inside the Express app.

## 🛠️ Troubleshooting

- **Database errors:** run `npx sequelize-cli db:migrate` inside the project.
- **CORS:** backend allows all origins.

## 📦 Deployment Notes

- Configure production DB and environment variables before deploying.
