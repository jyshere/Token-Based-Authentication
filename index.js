//Question
//-->cookie parser- why this and why we need it

const  express = require("express");
const app = express();

require("dotenv").config();
const p= process.env.PORT || 7000;

const cookieParser= require("cookie-parser");
app.use(cookieParser());

app.use(express.json());

require("./config/database").connect(); 
const user= require("./routes/user");

app.use("/api/v1",user);

//activate
app.get("/",(req,res)=>{
    res.send("server is running");
});

app.listen(p,()=>{
    console.log(`app started at port ${p}`);
    
})








