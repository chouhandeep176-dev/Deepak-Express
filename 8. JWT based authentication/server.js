import connect_DB from "./Config/db.js";
import dotenv from "dotenv";
import { app } from "./app.js";

dotenv.config();

// connect to database -->
connect_DB();

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`app is listening to http://localhost:${PORT}`);
});
