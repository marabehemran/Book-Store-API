const express = require("express");
const logger = require("./middlewares/logger");
const { notFound, errorHandler } = require("./middlewares/errors");
require("dotenv").config();
const connectToDB = require("./config/db");

//Connection with Database
connectToDB();
//init app
const app = express();

//apply Midleeares
app.use(express.json());

app.use(logger);
//Routes
app.use("/api/books", require("./routes/books"));
app.use("/api/authors", require("./routes/authors"));
app.use("/api/auth", require("./routes/auth"));
app.use("/api/users", require("./routes/users"));
//Error Handler Middkeware
app.use(notFound);
app.use(errorHandler);

//runing the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(
    `the server is runing in ${process.env.NODE_ENV} mode on port ${PORT}`,
  ),
);
