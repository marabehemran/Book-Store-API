# Book Store API

![Node.js](https://img.shields.io/badge/Node.js-5FA04E?style=flat&logo=nodedotjs&logoColor=white) ![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white) ![JWT](https://img.shields.io/badge/JWT-000000?style=flat&logo=jsonwebtokens&logoColor=white)

A REST API for managing books, authors and users, with login and password reset.

## Features

- Register and log in with JWT and hashed passwords
- Admin-only create, update and delete for books and authors
- Password reset by email, with EJS pages
- Filter books by price
- Image upload with Multer
- Request validation with Joi

## API

| Method | Route | Access |
| --- | --- | --- |
| POST | `/api/auth/register`, `/api/auth/login` | Everyone |
| GET | `/api/books`, `/api/books/:id` | Everyone |
| POST, PUT, DELETE | `/api/books`, `/api/books/:id` | Admin |
| GET | `/api/authors`, `/api/authors/:id` | Everyone |
| POST, PUT, DELETE | `/api/authors`, `/api/authors/:id` | Admin |
| GET | `/api/users` | Admin |
| GET, PUT, DELETE | `/api/users/:id` | Signed-in account |
| POST | `/api/upload` | Everyone |
| GET, POST | `/password/forgot-password` | Everyone |

Filter by price: `GET /api/books?minPrice=5&maxPrice=15`

## Getting started

Create a `.env` file:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=
JWT_SECRET_KEY=
USER_EMAIL=
USER_PASS=
```

```bash
git clone https://github.com/marabehemran/Book-Store-API.git
cd Book-Store-API
npm install
npx nodemon app
```

## Project structure

```text
config/        Database connection
controllers/   Request logic
middlewares/   Token check, errors, logging
models/        Mongoose models and Joi validation
routes/        API routes
views/         Password reset pages (EJS)
```
