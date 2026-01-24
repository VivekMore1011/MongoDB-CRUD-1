const express=require("express");
const app=express();

const userModel = require('./usermodel');

app.get('/',function(req,res){
    res.send("hey");
});

//asynchronuous code
app.get('/create',async (req,res)=>{
   let createduser=await userModel.create({
    name:"harsh",
    email:"harsh@gmail.com",
    username:"harsh"
   })

   //synchronous code
   res.send(createduser);
});


app.get('/update',async (req,res)=>{
   
   let updateduser=await userModel.findOneAndUpdate({username:"harsh"},{name:"harsh vandana sharma"},{new:true})
   res.send(updateduser);
});

app.get('/read',async (req,res)=>{
   let users = await userModel.find();
   res.send(users);
});

app.get('/delete',async (req,res)=>{
   let users = await userModel.findOneAndDelete({username:"harsh"});
   res.send(users);
});

app.listen(3000);