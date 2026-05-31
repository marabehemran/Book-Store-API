const express = require("express");
const logger = require("./middlewares/logger");
const { notFound, errorHandler } = require("./middlewares/errors");
require("dotenv").config();
const connectToDB = require("./config/db");
const path = require("path");
const helmet = require("helmet");
const cors = require("cors");

//Connection with Database
connectToDB();
//init app
const app = express();

//Startic Folder
app.use(express.static(path.join(__dirname, "images")));

//apply Midleeares
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(logger);

//Helmet
app.use(helmet());

//Cors Policy
app.use(
  cors({
    origin: "*",
  }),
);

//Set View Engine
app.set("view engine", "ejs");

//Routes
app.use("/api/books", require("./routes/books"));
app.use("/api/authors", require("./routes/authors"));
app.use("/api/auth", require("./routes/auth"));
app.use("/api/users", require("./routes/users"));
app.use("/api/upload", require("./routes/upload"));
app.use("/password", require("./routes/password"));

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
