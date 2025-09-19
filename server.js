import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { userRoutes } from "./routes/user.route.js";
const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);
app.use(express.json({ limit: "16kb" }));
// configuration for inc url data
app.use(express.urlencoded({ extended: true, limit: "16kb" }));

// configuration for  static assests
app.use(express.static("public"));
// config^n for client coockie manipul^n
app.use(cookieParser());

app.use(userRoutes);
export { app };
