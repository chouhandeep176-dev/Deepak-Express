import express from "express";
const router = express.Router();

//! Router level middleware
//? Applied to an Express Router object, not the whole app

//! router mw :-
router.use((req, res, next) => {
  console.log("curr time : ", Date.now());
  next();
});

router.post("/login", (req, res) => {
  res.send("login router handler");
});

router.delete("/logout", (req, res) => {
  res.send("logout router handler");
});

export default router;
