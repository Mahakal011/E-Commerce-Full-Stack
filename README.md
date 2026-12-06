# 🛒 E-Commerce App

A full-stack **E-Commerce** web application.

- **Frontend:** React 18 (Create React App) + Redux Toolkit + React Router + Bootstrap + Axios
- **Backend:** Node.js + Express + Sequelize + SQLite + JWT (jsonwebtoken) + bcrypt + Swagger
- **Database:** SQLite (`database.sqlite`)

## 📁 Project Structure

```
E-Commerce/
├── Backend/
│   ├── app.js
│   ├── config/
│   ├── migrations/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── database.sqlite
└── Frontend/
    └── src/
        ├── api.js
        ├── App.js
        ├── components/
        ├── features/
        ├── redux/
        └── services/
```

## ✅ Prerequisites

- Node.js (>= 16)
- npm (>= 8)
- Git

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Mahakal011/Ecommerce.git
cd E-Commerce
```

### 2. Run the Backend

```bash
cd Backend
npm install
npx sequelize-cli db:migrate
node app.js
```

- Server runs at: `http://localhost:8000`
- Swagger API docs: `http://localhost:8000/api-docs`

### 3. Run the Frontend

```bash
cd Frontend
npm install
```

Update the API base URL in `Frontend/src/api.js` to point to the backend:

```js
baseURL: 'http://localhost:8000'
```

```bash
npm start
```

- App runs at: `http://localhost:3000`

### 4. Run the Full App

1. Start backend → `http://localhost:8000`
2. Start frontend → `http://localhost:3000`
3. Frontend calls backend APIs via the URL configured in `src/api.js`.

## ⚙️ Configuration

- **Backend port:** `Backend/config/config.js` → `config.API.PORT` (default: `8000`)
- **Frontend API URL:** `Frontend/src/api.js` → `baseURL` (default: `http://localhost:3000`, change to `http://localhost:8000`)

## 📡 API Overview

- Products: `POST /product`, `POST /products`, `GET /product`, `PUT /product/:id`, `DELETE /product/:id`
- Users: `POST /user`, `POST /user/login`, `GET /user`, `GET /user/:id`
- Orders / Brands / Categories routes are mounted similarly inside the Express app.

## 🛠️ Troubleshooting

- **Database errors:** run `npx sequelize-cli db:migrate` inside `Backend`.
- **CORS issues:** backend enables CORS for all origins.
- **Port conflicts:** change backend port in `Backend/config/config.js` and update frontend API URL accordingly.

## 📦 Deployment Notes

- Backend: build/start with Node; configure production DB.
- Frontend: set API URL to deployed backend URL.
