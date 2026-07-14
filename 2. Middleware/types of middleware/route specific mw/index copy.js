import express from "express";

const app = express();
const port = 3000;

app.use(express.json());

//! route specific middleware
//? they run for a specific route :-

function auth(req, res, next) {

  if (req.body?.user?.role === "employee") {

    console.log("authunticated :)");
    next(); // move forward
    
  } else {
    res.status(401).send("not authorised to access dashboard"); // break req-res cycle
  }
}

app.post("/dashboard", auth, (req, res) => {
  res.json({
    user: {
      name: "Deepak",
      role: "admin",
    },
    stats: {
      users: 120,
      sales: 3400,
    },
  });
});

app.get("/", (req, res) => {
  res.send("hello world deepak kya haal chal");
});

app.listen(port);
