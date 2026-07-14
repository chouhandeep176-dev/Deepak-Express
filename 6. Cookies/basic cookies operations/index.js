import express from "express";

//! import cocokie parser -->
import cookieParser from "cookie-parser";

const PORT = 3000;
const app = express();

//! use cookie-parser as MW -->
app.use(cookieParser());

// route -->
app.get("/", (req, res) => {
  res.send("hello express !");
});

//! Cookie : small text file stored on brower by sites for personalization, session, tracking etc.

//? Set a cookie -->
app.get("/get-cookie", (req, res) => {
  res.cookie("user", "Deepak", { maxAge: 2 * 60 * 1000 });
  res.cookie("token", "12345678", { maxAge: 20 * 60 * 1000 });

  res.send("cookie sent !");
});

//? get all cookies -->
app.get("/show-cookies", (req, res) => {
  console.log(req.cookies);
  res.send("all cookies showed ");
});

//? clear a cookie based on key name -->
app.get("/clear-cookie", (req, res) => {
  // clear user cookie ->
  res.clearCookie("user");

  res.send("Cookie cleared");
});

app.listen(PORT, () => {
  console.log(`app is listening on port https://localhost:${PORT}`);
});

/* //?Options explained -->

. httpOnly → JS can’t access (security)
. maxAge → expiry time (ms)
. secure → HTTPS only
. sameSite → CSRF protection */
