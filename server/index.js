require('dotenv').config()
const express=require('express');     // To  Generate Server
const cors =require('cors');            //To Transfer Data
const app=express();
const db=require('./db.js');
const userRouts=require('./routes/users.js');
const authRouts=require('./routes/auth.js');
const auths =require('./middle/aauth.js');
const{User}=require('./model/User.js');
app.use(cors());
app.use(express.json());
app.use('/api/users',userRouts);
app.use('/api/auth',authRouts);
db()
app.get('/',(_req,res)=>{
    res.send("Api Running da")
})
//token verify
app.get('/api/me',auths,authRouts,async(req,res)=>{
    const me = await User.findById(req.user.id).select('-passwordHash');
    if(!me) return res.status(404).send("user not found");
    res.send(me);
})
const port=process.env.PORT || 5000;

app.listen(port,()=>console.log(`Listening on ${port}`));