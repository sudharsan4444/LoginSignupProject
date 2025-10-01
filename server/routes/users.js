const router = require('express').Router();
const bcrypt=require('bcrypt');
const {User,registerSchema}=require('../model/User');
router.post('/',async(req,res)=>{
    // 1.) Validate inputs
    const{error,value}= registerSchema.validate(req.body);
    if(error) return res.status(400).send(error.details[0].message);

    //2.)Email validation
    const exists = await User.findOne({email:value.email.toLowerCase()});
    if(exists) return res.status(409).send('Email already exists');

    //hash the password
    const saltRounds=Number(process.env.SALT_ROUNDS)||10;
    const passwordHash= await bcrypt.hash( value.password,saltRounds);

    const user = await User.create({
        firstName:value.firstName,
        lastName:value.lastName,
        email:value.email.toLowerCase(),
        passwordHash
        
    });
 res.status(200).send({
    id:user._id,
    firstName:user.firstName,
    lastName:user.lastName,
    email:user.email
 });

    })
    module.exports =router;