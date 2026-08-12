import express from "express";
import bcrypt from 'bcryptjs';
import randomUUID from 'crypto';
import { readUsers, writeUsers, findByEmail } from "../utils/db.js";
import {signToken} from '../utils/jwt.js';
import authenticate from "../middleware/authenticate.js";
import { blacklistToken } from "../utils/token-blacklist.js";

const router = express.Router();
router.post('/register', async (req, res, next) =>{
    try {
        const email = req.body.email;
        const password = req.body.password;
        if(!email || !password)    {
          return  res.status(400).json("Email and password are required")
        }
        if(findByEmail(email)){
          return  res.status(409).send("Email already in use")
        }   
        const passwordHash = await bcrypt.hash(password,10);
        const users = readUsers();
        const user = {
            id: randomUUID,
            email,
            passwordHash,
            role: 'user'
        }        
        users.push(user);
        writeUsers(users);
        const payload = {id: user.id, email, role: user.role}
        const token = signToken(payload)
        res.status(201).json({message: "User registered successfully", token});
        return;
    } catch (error) {
        console.error(error);
    }    
});

router.post("/login", async (req,res,next)=>{
    try {
        const email = req.body.email;
        const password = req.body.password;
        const user = findByEmail(email);
        if(!email || !password)    {
          return  res.status(400).json("Invalid credentials")
        }
        if(!user){
          return  res.status(401).send("Invalid credentials")
        } 
        const match = await bcrypt.compare(password, user.passwordHash)
        if(!match){
            return  res.status(401);
        }
        if(match){
            const token = signToken({user: user.id, email, role: user.role})
            return res.json({message: "Logged in successfully", token});
        }

    } catch (error) {
        
    }
});

router.get("/profile", authenticate, (req,res)=>{
    return res.json({user: req.user})
});

router.post("/logout", authenticate, (req,res, next)=>{
    const token = req.headers.authorization.split(" ")[1];
    blacklistToken(token);
    return res.json({message: "Logged out successfully"});
})

export default router;