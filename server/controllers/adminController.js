const adminModel = require('../models/adminModel');
const authModel = require('../models/authModel');
const bcrypt = require('bcrypt');

//Staff operations by admin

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

//Class operations by admin

async function createClass(req,res){
    const {semester,dept,division} = req.body;
    if(!semester || !dept || !division){
        res.status(400).json({message: "All fields required"});
    }
    const result = await adminModel.createClass(semester,dept,division);
    if(result.success){
        res.status(201).json({message: "Class created successfully", classId: result.classId});
    }else{
        res.status(500).json({message: "Error creating class"});
    }
}

async function getClasses(req,res){
    const result = await adminModel.getClasses();
    res.status(200).json(result);
}

async function updateClass(req,res){
    const classId = req.params.id;
    const {semester,dept,division} = req.body;
    const result = await adminModel.updateClass(classId,semester,dept,division);
    if(result.success){
        res.status(200).json({message: "Class updated successfully"});
    }else{
        res.status(500).json({message: "Error updating class"});
    }
}

async function deleteClass(req,res){
    const classId = req.params.id;
    const result = await adminModel.deleteClass(classId);
    if(result.success){
        res.status(200).json({message: "Class deleted successfully"});
    }else{
        res.status(500).json({message: "Error deleting class"});
    }
}

async function createSubject(req,res){
    const { name,dept,credit } = req.body;
    if(!name || !dept || !credit){
        res.status(400).json({message: "All fields required"});
    }
    const result = await adminModel.createSubject(name,dept,credit);
    if(result.success){
        res.status(201).json({message: "Subject created successfully", subjectId: result.subjectId});
    }else{
        res.status(500).json({message: "Error creating subject"});
    }
}

async function getSubjects(req,res){
    const result = await adminModel.getSubjects();
    res.status(200).json(result);
}

async function updateSubject(req,res){
    const subjectId = req.params.id;
    const { name,dept,credit } = req.body;
    const result = await adminModel.updateSubject(subjectId,name,dept,credit);
    if(result.success){
        res.status(200).json({message: "Subject updated successfully"});
    }else{
        res.status(500).json({message: "Error updating subject"});
    }
}

async function deleteSubject(req,res){ 
    const subjectId = req.params.id;
    const result = await adminModel.deleteSubject(subjectId);
    if(result.success){
        res.status(200).json({message: "Subject deleted successfully"});
    }else{
        res.status(500).json({message: "Error deleting subject"});
    }
}

module.exports = {
    createStaff,
    getStaff,
    updateStaff,
    deleteStaff,
    createClass,
    getClasses,
    updateClass,
    deleteClass,
    createSubject,
    getSubjects,
    updateSubject,
    deleteSubject
};
