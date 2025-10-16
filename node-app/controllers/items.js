const router=require("express").Router();
const Item=require("../models/Item");
const bodyParser=require("body-parser");

const express=require("express");
const app=express();

app.use(bodyParser.urlencoded({ extended: true }));

router.get("/",(req,res)=>{
   Item.find()
    .then((foundItems)=>{
    res.render("items",{items:foundItems});
    })
    .then((err)=>{console.log(err)});

    
})

router.get("/additems",(req,res)=>{
    res.render("additems.ejs");
})

router.post("/additems",(req,res)=>{
    const itemId=req.body.itemId;
    const itemName=req.body.itemName;

    const newItem=new Item({
        itemId:itemId,
        itemName:itemName
    });
    newItem.save()
    .then((err)=>{
        console.log(err);
    })
    res.redirect("/");
})

router.post("/deleteitem",(req,res)=>{
    const id=req.body.deletebtn;
    console.log(id);
    Item.findOneAndDelete({itemId:id})
    .then((err)=>{
        console.log(err);
    })
    res.redirect("/");
})


module.exports = router;