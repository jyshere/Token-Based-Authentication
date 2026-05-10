const express = require("express");
const router= express.Router();

const{login,signup}=require("../controllers/Auth");
const {auth,isStudent,isAdmin}= require("../middlewares/auth");
const User = require("../model/User");

router.post("/login",login);
router.post("/signup",signup);


//testing route
router.get("/test",auth,(req,res)=>{
    res.json({
        sucess:true,
        message:"Welcome to the testing route"
    });
});

//protected routes
router.get("/student",auth,isStudent,(req,res)=>{
    res.json({
        sucess:true,
        message:"Welcome to the Students protected route"
    });
});

router.get("/admin",auth,isAdmin,(req,res)=>{
    res.json({
        sucess:true,
        message:"Welcome to the Admins protected route"
    });
});

router.get("/getMail",auth,async (req,res)=>{
    try{
        const id=req.user.id;
        const user=await User.findById(id);

         res.status(200).json({
            success:true,
            user:user,
            message:"Welcome to the Email route",
        });
        
    }catch(error){
       res.status(500).json({
            success:false,
            error:error.message,
            message:"gandiya fatt gyi",
        });
    }
   
    
    
});

module.exports= router;