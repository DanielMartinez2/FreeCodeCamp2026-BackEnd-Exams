import express from 'express'
import { findByUsername } from '../utils/db.js';
import { authenticate } from '../middleware/authenticate.js';
import { signToken } from '../utils/jwt.js';
import bcrypt from 'bcryptjs';
const router = express.Router();

router.post('/login', async (req,res,next)=>{
    const username = req.body.username;
    const password = req.body.password;
    if(!username || !password){
        return res.status(400).json({"error": "Missing username or password"});
    }
    const user = findByUsername(username);
    if(!user){
        return res.status(401).json({"error": "Invalid credentials"});
    }
    const match = await bcrypt.compare(password, user.passwordHash);
    if(!match){
        return res.status(401).json({"error": "Invalid credentials"});
    }else{
        const payload = {id: user.id, name: user.name, username: user.username, role: user.role}
        const token = signToken(payload);
        return res.status(200).json({message: "Logged in", token})
    }
})

export default router;