import express from "express";
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("Get request");
});

//? Wildcard "*" string :-
//! explain: wildcard strings must be given a name and should be enclosed within {} ->

app.get("/users/{*wildcard}", (req, res) => {
  res.send(`wildcard value is "${req.params.wildcard}"`);
});

//? Optional character "{}" (not "?" anymore) :-
//! explain: The optional character '?' is no longer supported, use braces '{}' instead ->

app.get("/files/:file{.:ext}", (req, res) => {
  const fileName = req.params.file;
  const fileExt = req.params.ext ? "." + req.params.ext : "";

  res.send(`requested file is sent \"${fileName}${fileExt}\"`);
});


//? parameter id ":" :-
//! explain: parameter id is used to capture dynamic values that may change ->
app.get("/products/:productId", (req, res)=>{

  const productId = req.params.productId;
  res.send(`product is "${productId}"`);

})


//! Note: Regexp characters are not supported (+, -, [] etc.)

app.listen(port);
