import express from "express";

//! Router :
const router = express.Router();

//? write routes in a different file via router and export it :

router.get("/forgot-password", (req, res)=>{
    res.send("The password has been sent");
})

router.put("/update-password", (req, res)=>{
    res.send("The password has been updated");
})

router.post("/login", (req, res)=>{
    res.send("User has been logged in");
})

router.delete("/logout", (req, res)=>{
    res.send("User has been logged out");
})

//? export it as default :
export default router;