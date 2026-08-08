import User from "../models/User.model.js";
import data from "../config.js";

const createUser = async(req, res)=>{
    try {        
        const { name, email, password, phoneNumber, address, requirements } = req.body;
        console.log(name, email, phoneNumber, address, requirements)
        if(!name || !email || !phoneNumber){
            return res.status(400).json({
                status: "N",
                error: `${data.statusMessages.badRequest}`,
                message:`${data.statusMessages.fillAllRequiredFields}`
            })
        }        
        const newUser = new User({ name, email, password, phoneNumber, address, requirements });
        await newUser.save();
        return res.status(200).json({status: "Y", errorMessage: data.statusMessages.recordCreated});
    
    } catch (error) {
        return res.status(500).json({status: "E", errorMessage: `${data.statusMessages.internalServerError} ${error}`});
    }
}

const getUsers = async(req, res)=>{
    try {
        const users = await User.find();
        if(!users || users.length === 0){
            return res.status(400).json({status: "N", errorMessage: data.statusMessages.recordNotFound});
        }
        return res.status(200).json({status: "Y", errorMessage: data.statusMessages.success, data: users});
    
    } catch (error) {

        return res.status(500).json({status: "E", errorMessage: `${data.statusMessages.internalServerError} ${error}`});
    }
}

const updateUser = async(req, res)=>{
    let id = req.params.id;
    try {
        const { name, email, password, phoneNumber, address, requirements } = req.body;
        if(!name || !email || !phoneNumber){
            return res.status(400).json({
                status: "N",
                error: `${data.statusMessages.badRequest}`, 
                message:`${data.statusMessages.fillAllRequiredFields}`
            })
        }
        const user = await User.findById(id);
        if(!user){
            return res.status(400).json({status: "N", errorMessage: `${data.statusMessages.recordNotFound} with id:${id}`});
        }

        const updatedUser = await User.findByIdAndUpdate(id, { name, email, password, phoneNumber, address, requirements }, {new: true, runValidators: true});
        if(updatedUser) {
            return res.status(200).json({status: "Y", errorMessage: data.statusMessages.recordUpdated, data: updatedUser});            
        } 
    
    } catch (error) {
        return res.status(500).json({status: "E", errorMessage: `${data.statusMessages.internalServerError}  ${error}`});
    }
}

const deleteUser = async(req, res)=>{
    let id = req.params.id;
    try {
        const user = await User.findByIdAndDelete(id);
        if(!user){
            return res.status(400).json({status: "N", errorMessage: `${data.statusMessages.recordNotFound} with id:${id}`});
        }
        return res.status(200).json({status: "Y", errorMessage: data.statusMessages.recordDeleted});
    
    } catch (error) {
        return res.status(500).json({status: "E", errorMessage: `${data.statusMessages.internalServerError} ${error}`});
    }
}

export { createUser, getUsers, deleteUser, updateUser};