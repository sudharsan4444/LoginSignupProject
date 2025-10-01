const mongoose=require('mongoose')
module.exports =async ()=>{
    const url=process.env.DB;
    try{
        await mongoose.connect(url)
        console.log("Connected MongoDB")
    }catch(err){
        console.log(err.message," in connection");
        process.exit(1);
    }
}