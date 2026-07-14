import express from "express";
import router from "./routes/authRouter.js"; // import router 

const app = express();
const port = 3000;

// load router :-
app.use("/auth", router);

app.get("/", (req, res) => {
  res.send("hello root route");
});

app.listen(port);
