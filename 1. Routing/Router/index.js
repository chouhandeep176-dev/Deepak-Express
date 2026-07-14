import express from "express";

//? import router :
import authRouter from "./routes/authRouter.js";

const app = express();
const port = 3000;

//? use router with some base URL path :
app.use("/auth", authRouter);

app.listen(port);
