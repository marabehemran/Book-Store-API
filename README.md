# Book Store API

A REST API for managing books and authors, built with Node.js, Express and MongoDB.

## Features

- Register and log in with JWT authentication and hashed passwords
- Admin-only create, update and delete for books and authors
- Password reset by email, with EJS pages
- Image upload with Multer
- Request validation with Joi

## Run

```bash
git clone https://github.com/marabehemran/Book-Store-API.git
cd Book-Store-API
npm install
npx nodemon app
```

Create a `.env` file first:

```env
PORT=
NODE_ENV=development
MONGO_URI=
JWT_SECRET_KEY=
USER_EMAIL=
USER_PASS=
```

## Tech

Node.js, Express, MongoDB with Mongoose, JWT, bcryptjs, Joi, Multer, Nodemailer, Helmet, EJS
