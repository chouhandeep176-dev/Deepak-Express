import express from "express";
import { register, login, logout } from "../Controllers/auth.controller.js";

const authRouter = express.Router();

//! JWT authentication -->

//? #Register -->
authRouter.post("/register", register);

//? #Login -->
authRouter.post("/login", login);

//? #Logout -->
authRouter.post("/logout", logout);

export default authRouter;