import express from "express";

import authRouter from "./Routes/auth.routes.js"
import userRouter from "./Routes/user.routes.js";

import cookieParser from "cookie-parser";

export const app = express();

// some middleware -->
app.use(express.json());
app.use(cookieParser());

// add authentication and user router -->
app.use("/auth", authRouter);
app.use("/user", userRouter);

