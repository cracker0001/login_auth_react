import express from 'express';
import mongoose from 'mongoose'
import { connectDB } from './Models/db.js';
import { User } from './Models/user.js';
import AuthRouter from './Routes/AuthRouter.js';
import cors from 'cors';
import dotenv from 'dotenv';
const app = express();

dotenv.config();

const PORT =  process.env.PORT || 8080;



app.use(express.json());
app.use(cors());

try{
    connectDB();
    console.log('db connected');
}
catch(err){
    console.log('err');
}

app.get('/ping',(req,res)=>{
    res.send('hello');
})
app.use('/test',AuthRouter)

app.listen(PORT, ()=>{
    console.log(`server is on ${PORT}`);
})