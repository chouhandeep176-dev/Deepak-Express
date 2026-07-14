import express from "express";

const app = express();
const port = 3000;

//! Error handling middleware 
//? they catch error arised from other "middleware" and "routes" and handle them

app.get("/", (req, res)=>{
    res.send("hello world deepak");
})

//! "sync" error are automatically forwarded to Error handling mw :-
app.get("/error", (req, res, next)=>{
    const err = new Error("something went wrong!!!");
    throw err; // directy throw error
})

//! "async" error must be called with next() :-
app.get("/async-error", async (req, res)=>{
    
    try {
        throw new Error("something went wrong!!!");
    }
    catch(err) {
        next(err); // pass error with next()
    }

})

//? Error handling middleware  :-
app.use((err, req, res, next)=>{

    console.log(err.message);
    console.log(err.name);

    return res.status(500).send("something went wrong!!");
})

app.listen(port);