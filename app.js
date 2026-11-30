const path = require("node:path");
const { body, validationResult } = require("express-validator");

const bcrypt = require("bcryptjs");
const { Pool } = require("pg");

const express = require("express");
const session = require("express-session");
const passport = require("passport");

const LocalStrategy = require("passport-local").Strategy;

const app = express();
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));

app.use(session({ secret: "cats", resave: false, saveUninitialized: false }));
app.use(passport.session());
require("./config/passport");
app.use(express.urlencoded({ extended: false }));

const authRouter = require("./routes/authRouter");
const msgRouter = require("./routes/msgRouter");
app.use("/message",msgRouter);
app.use("/", authRouter);



app.listen(3000, (error) => {
  if (error) {
    throw error;
  }
  console.log("app listening on port 3000!");
});
