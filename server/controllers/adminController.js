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

module.exports = {
    createStaff
};
