const express = require("express");
const connectToDB = require("./src/db/db");

connectToDB()
const app = express();

app.use(express.json());// Middleware to parse JSON bodies

app.get("/",(req, res)=>{
   res.send("Hello, World!");
})

app.post("/notes",(req, res)=>{
    const{ title, content } = req.body;
    console.log(title, content);
    // console.log(req.body);
})

app.listen(3000,(req, res)=>{
    console.log("server is running on pport 3000")
})