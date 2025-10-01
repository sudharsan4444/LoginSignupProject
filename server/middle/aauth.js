// const { application } = require('express');
const jwt = require('jsonwebtoken');
// const {model}=require('mongoose');
module.exports =(req,res,next)=>{
    const header = req.headers.authorization || '';

    //Check if user token provided or not
    const token = header.startsWith('Bearer ')?header.slice(7):null;
    if(!token) return res.status(401).send("No token provided");
    try{
        const decode = jwt.verify(token,"bagga")
        req.user =decode;
        next();
    }catch(error){
        return res.status(401).send("Invalid or Expired Token");
    }
}