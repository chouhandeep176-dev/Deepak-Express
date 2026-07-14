import express from "express";
import verifyJwtToken from "../Middlewares/auth.middleware.js";
import { profile, home } from "../Controllers/user.controller.js";

const userRouter = express.Router();

//? Home route -->
userRouter.get("/", home);

//? #Profile -->
userRouter.get("/profile", verifyJwtToken, profile);

export default userRouter;
