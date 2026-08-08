import express from "express";
import User from "../models/User.model.js";
import data from "../config.js";
import bcrypt from "bcryptjs";

const router = express.Router();


router.post("/signup", async (req, res)=>{
    console.log(req.body)
    const { name, email, password, phoneNumber, address, requirements } = req.body;
    try {
        if(!name || !email || !password){
            return res.status(400).json({status: "N", error: `${data.statusMessages.badRequest}`, message:`${data.statusMessages.fillAllRequiredFields}`, });
        }
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(409).json({status: "N", error: `${data.statusMessages.userAlreadyExist} with email: ${email}`});
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({name, email, password: hashedPassword, phoneNumber, address, requirements});
        await newUser.save();
        res.status(201).json({status: "Y", message: `${data.statusMessages.userRegisteredSuccessfully}`})
    } catch (error) {
        return res.status(500).json({ status: "N",  error: `${data.statusMessages.internalServerError} ${error}`});;
    }
});

router.post("/login", async (req, res)=>{
    console.log(req.body)
    const { email, password } = req.body;
    try {
        if(!email || !password){
            return res.status(400).json({status: "N", error: `${data.statusMessages.badRequest}`, message:`${data.statusMessages.fillAllRequiredFields}`, });
        }
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(409).json({status: "N", error: `${data.statusMessages.userAlreadyExist} with email: ${email}`});
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({name, email, password: hashedPassword, phoneNumber, address, requirements});
        await newUser.save();
        res.status(201).json({status: "Y", message: `${data.statusMessages.userRegisteredSuccessfully}`})
    } catch (error) {
        return res.status(500).json({ status: "N",  error: `${data.statusMessages.internalServerError} ${error}`});;
    }
});

export default router