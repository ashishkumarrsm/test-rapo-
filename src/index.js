const express= require("express");


const app = express()

app.get("/",async(req,res)=>{
    res.status(201).json({
        message:"Succes",
        
    })
})

module.exports= app