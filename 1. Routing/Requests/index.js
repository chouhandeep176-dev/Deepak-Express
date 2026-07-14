import express from "express";

const app = express();
const PORT = 3000;

//? syntax: app.METHOD(ENDPOINT, HANDLER)

// Get route -->
app.get("/", (req, res) => {
  res.send("Get request");
});

// Post route -->
app.post("/users", (req, res) => {
  res.send("Post request");
});

// Put route -->
app.put("/user/:id", (req, res) => {
  res.send(`Put request for : ${req.params.id}`);
});

// Delete route -->
app.delete("/ id", (req, res) => {
  res.send(`Delete request for : ${req.params.id}`);
});

app.listen(PORT, () => {
  console.log(`app is running at http://localhost:${PORT}`);
});
