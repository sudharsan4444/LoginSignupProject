const router=require('express').Router();
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
const {User,loginSchema}=require('../model/User');

//Post: /api/auth 
router.post('/',async(req,res)=>{
     const{error,value}=loginSchema.validate(req.body);
    if(error) return res.status(400).send(error.details[0].message);
    //find user email
    const user = await User.findOne({email:value.email.toLowerCase()})
    if(!user) res.status(401).send('Invalid Email or Password');

    //Check user password
    const ok = await bcrypt.compare(value.password,user.passwordHash)
    if(!ok) res.status(401).send('Password or email Incorrect');

    //Create JWT token
    const token = jwt.sign(
        {
            id:user._id,email:user.email,name:user.firstName
        },process.env.JWT_SECRET || "bagga"
        ,{expiresIn:process.env.JWR_EXPIRES_IN || '1h'}

    )
    res.send({
        message:"Logged in successfully",
        token,
         id:user._id,email:user.email,firstName:user.firstName,lastName:user.lastName
    })

})
module.exports=router;