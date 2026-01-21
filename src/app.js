const express = require("express")
const morgan= require("morgan")

const app = express()

app.set("view engine" , "ejs")
app.use(morgan("dev"))



app.post("/api/auth/register",(req, res)=>{
    res.send("register successfuly ")
})

app.get("/", (req, res)=>{
    res.render("index")


})

 

module.exports = app