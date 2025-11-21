import  bcrypt  from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { v4 as uuidv4 } from "uuid";



export const register = async (req , res)=>{
    try {
        const {name ,email , password , phone} = req.body ;

        const firbasePhone = req.firebaseUser?.phone_number ;
        const firbaseUid = req.firbaseUser?.uid ;

        if(firbasePhone !== phone){
            return res.status(400).json({message : "Phone number not verified"})
        }

        const existingUser = await User.findOne({$or: [{email}, {phone}]});

        if(existingUser){
            return res.status(400).json({message:"User already exists"});
        }

        const hashedPassword = await bcrypt.hash(password , 12);

        const user = await User.create({
            uniqueId : uuidv4(),
            name,
            email,
            password : hashedPassword,
            phone,
            firbaseUid,
            role:"user",
            isPhoneVerified : true,
            isVarified : true,    
        });

        const token = jwt.sign(
            {id:user._id, role:user.role,uniqueId:user.uniqueId},
            process.env.JWT_SECRET,
            {expiresIn:"30d"}
        );

        const safeUser = {
            id : user._id,
            uniqueId : user.uniqueId,
            name : user.name,
            email : user.email,
            phone : user.phone,
            role : user.role,

        };

        return res.status(201).json({user : safeUser , token , message:"User registered successfully"});
    } catch (error) {
        console.error("Error in register controller:", error);
        return res.status(500).json({message:"Internal server error", error: error.message,});
    }
}