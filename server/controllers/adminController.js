const adminModel = require('../models/adminModel');
const authModel = require('../models/authModel');
const bcrypt = require('bcrypt');

async function createStaff(req,res){
    const {name,phone,email,dept,username,password} = req.body;
    if(!name || !phone || !email || !dept || !password){
        res.status(400).json({message: "All fields required"});
    }

    //Insert into users table
    const hashedPassword = await bcrypt.hash(password,10);
    const user = await authModel.createUser(username || email, hashedPassword, 'staff');
    if (!user || !user.user_id) {
        return res.status(500).json({ message: "Failed to create user" });
    }

    //Insert into staff table
    const result = await adminModel.createStaff(name,phone,email,dept,user.user_id);
    if(result.success){
        res.status(201).json({message: "Staff created successfully", staffId: result.staffId});
    }else{
        res.status(500).json({message: "Error creating staff"});
    }
}

async function getStaff(req,res){
    const result = await adminModel.getStaff();
    res.status(200).json(result);
}

async function updateStaff(req,res){
    const staffId = req.params.staff_id;
    const {name,phone,email,dept} = req.body;

    if(!name || !phone || !email || !dept){
        res.status(400).json({message: "All fields required"});
    }

    const result = await adminModel.updateStaff(staffId,name,phone,email,dept);
    if(result.success){
        res.status(200).json({message: "Staff updated successfully"});
    }else{
        res.status(500).json({message: "Error updating staff"});
    }
}

async function deleteStaff(req,res){
    const staff_id = req.params.id;
    const result = await adminModel.deleteStaff(staff_id);
    if(result.success){
        res.status(200).json({message: "Staff deleted"});
    }else{
        res.status(500).json({message: "Staff not found"});
    }
}

module.exports = {
    createStaff,
    getStaff,
    updateStaff,
    deleteStaff
};
