import express from "express";

const app = express();
const port = 3000;

//! Multipart form data = text, files(images, pdf, video etc.)
//? multer is used to handle files sent as imput from client side :-

import multer from "multer"; // import multer
// const upload = multer({dest: "uploads/"});

import path from "path";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + file.fieldname + ext);
  },
});

const upload = multer({ storage });

// when single file is sent :-
app.post("/data", upload.single("profile"), (req, res) => {
  console.log(req.body);
  console.log(req.file);

  res.send("Form data received");
});

// when multiple files are sent :-
app.post(
  "/data-multiple",
  upload.fields([
    { name: "profile", maxCount: 1 },
    { name: "gate", maxCount: 1 },
  ]),
  (req, res) => {
    console.log(req.body);
    console.log(req.files);

    res.send("Form data received");
  },
);

// when multiple files are sent from same imput field:-
app.post("/data-multiple-from-same-imput", upload.array("photos", 2), (req, res) => {
  console.log(req.body);
  console.log(req.files);

  res.send("Form data received");
});

app.get("/", (req, res) => {
  res.send("hello yaar");
});

app.listen(port);
