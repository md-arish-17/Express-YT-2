const express = require("express")
const app = express()

app.get("/",(req,res)=>{
    res.send("Hyy It is a GET Request")
})

app.post("/items",(req,res)=>{
    // res.send("it is a post request")
    res.sendFile("./index.html",{root:__dirname})
})

app.put("/item/:id",(req,res)=>{
    // res.send("it is a put request")
    res.json({ a:10, b:20, c:30 })
})

app.delete("/items/:id",(req,res)=>{
    res.send("it is a delete request")
})

app.listen(3000,()=>{
    console.log("code working on port 3000")
})