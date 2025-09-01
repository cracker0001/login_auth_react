import { User } from "../Models/user.js"
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
export const signup = async (req,res)=>{
    try{
         const {name,email,password} = req.body;
        
         const user = await User.findOne({email});
         if(user){
           return res.status(409).json({message:'user already exist'});
         }
         const hashPassword = await bcrypt.hash(password,10);
         const userModel = await User.create({
            name,
            email,
            password: hashPassword
         })
         res.status(201).json({
            message: 'signup successfully',
            success: true
         })
    }catch(err){
          res.status(500).json({
            message: 'somthing got problem',
            success: false
         })
    }
}

export const login = async (req,res)=>{
try{
       const {email,password} = req.body;
    const userModel = await User.findOne({email}); 
    if(!userModel){
       return res.status(403).json({message: 'something get wrong'});
    }
    const ispassEqual = await bcrypt.compare(password,userModel.password)
    if(!ispassEqual){
         return res.status(403).json({message: 'something get wrong'});
    }
    const jwttoken = jwt.sign({email: userModel.email,_id: userModel._id},

        process.env.JWT_SECRET,
        {expiresIn: '24h'}
    );
      res.status(200).json({
            message: 'signup successfully',
            success: true,
            jwttoken,
            email,
            name: userModel.name
         })
}
catch(err){
          res.status(500).json({
            message: 'something problem',
            success: false
         })
    }
}