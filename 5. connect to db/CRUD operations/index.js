import express from "express";

// import model -->
import Customer from "./schemas/customer-schema.js";
import connect_DB from "./db.js";

const PORT = 3000;

connect_DB(); // connect to DB

const app = express();

app.use(express.json());

//! CRUD operations -->

//? "Create" and store data in DB -->
app.post("/users", async (req, res) => {
  const { name, age, weight } = await req.body;

  try {
    // create data to be send to DB using model -->
    const newCustomer = new Customer({
      name: name,
      age: age,
      weight: weight,
    });

    await newCustomer.save(); // save the data

    res.status(200).json({ success: true, message: "data stored on DB" });
  } catch (err) {
    res.status(500).json({ message: "can't store data", success: false });
  }
});

//? "Read" or view-->
app.get("/users", async (req, res) => {
  try {
    const allCustomer = await Customer.find(); // use model.find() method
    console.log(allCustomer);
    res.send("ok");
  } catch (err) {
    res.status(500).json({ message: "can't store data", success: false });
  }
});

//? "Update" operation -->
app.put("/users/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updatedData = req.body;

    // find by id and update data -->
    const updatedCustomer = await Customer.findByIdAndUpdate(id, updatedData, {
      new: true,
    });

    if (!updatedCustomer)
      return res.status(404).json({ message: "User not found" });

    res.status(200).json({ message: "data updated", data: updatedCustomer });
  } catch (err) {
    res.status(500).json({ message: "can't update data", success: false });
  }
});

//? "Delete" operation -->
app.delete("/users/:id", async (req, res) => {
  try {
    const data = await Customer.findByIdAndDelete(req.params.id);

    console.log(data);

    res.status(200).json({ message: "Customer data deleted", success: true });
  } catch (err) {
    res.status(500).json({ message: "could not delete data", success: false });
  }
});

app.listen(PORT, () => {
  console.log("app is listening");
});
