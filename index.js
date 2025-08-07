import express from "express";
import cors from "cors";
import db from "./utils/db.js";
import cookieParser from "cookie-parser";
import userRoutes from "./routes/user.routes.js";
import dotenv from "dotenv";
dotenv.config();


const app= express()
const port= process.env.PORT||4000;

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())


app.use(cors({
    origin:"process.env.BASE_URL",
    credentials:true,
    methods:['GET','POST','DELETE','OPTIONS'],
    allowedHeaders:['Content-Type','Authorization']

}));

app.get('/shruti',(req,res)=>{
    res.send('hi')
})

db();

app.use("/api/vi/users",userRoutes)

app.listen(port,()=>{
    console.log(`Example app listening on port ${port}`);
     
})