const express = require("express");
const app = express();
const mongoose = require("mongoose");

const itemRoute=require("./controllers/items")

app.use(express.urlencoded({ extended: true })); 
app.set("view engine", "ejs");

mongoose
  .connect("mongodb://127.0.0.1:27017/ItemDB")
  .then(() => console.log(`Connected to ItemDB`));

app.use("/api",itemRoute);

app.get("/",(req,res)=>{
    res.redirect("/api");
})

app.listen(3000, function (req, res) {
  console.log("Server is running on port 3000");
});