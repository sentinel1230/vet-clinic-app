require("dotenv").config();
require("./models");

const express = require("express");
const cookieParser = require("cookie-parser");
const sequelize = require("./db");
const router = require("./routes/index");
const errorMiddleware = require("./middlewares/error-middleware");
const path = require("node:path");

const PORT = process.env.PORT;
const app = express();

app.disable("x-powered-by");
app.use(express.json());
app.use(cookieParser());

const cors = require("cors");
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use("/static", express.static(path.resolve(__dirname, "static")));

app.use("/api", router);
app.use(errorMiddleware);

const start = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();

    app.listen(PORT, () => console.log(`Server started at ${PORT}`));
  } catch (e) {
    console.log("error", e);
  }
};

start();
