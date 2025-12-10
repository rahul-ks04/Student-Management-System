const db = require('../config/db');
const { get } = require('../routes/adminRoutes');

async function createStaff(name, phone, email, dept, userId) {
    try {
        const query = 'INSERT INTO staff (name, phone, email, dept, user_id) VALUES ($1, $2, $3, $4, $5) RETURNING staff_id';
        const values = [name, phone, email, dept, userId];
        const result = await db.query(query, values);
        return { success: true, staffId: result.rows[0].staff_id };
    } catch (error) {
        console.error('Error creating staff:', error);
        return { success: false };
    }
}

async function getStaff() {
    try {
        const query = 'Select * from staff';
        const result = await db.query(query);
        return result.rows;
    } catch (error) {
        console.error('Error fetching staff:', error);
        return [];
    }
}

async function updateStaff(staffId, name, phone, email, dept) {
    try {
        const query = 'UPDATE staff SET name=$1, phone=$2, email=$3, dept=$4 WHERE staff_id=$5';
        const values = [name, phone, email, dept, staffId];
        await db.query(query, values);
        return { success: true };
    } catch (error) {
        console.error('Error updating staff:', error);
        return { success: false };
    }
}

async function deleteStaff(staffId){
    try{
        const query = `DELETE FROM staff WHERE staff_id = $1`;
        const values = [staffId];
        const result = await db.query(query,values);
        if(result.rowCount>0){
            return { success: true };
        }else{
            return { success: false };
        }
    }catch(err){
        console.error('Error deleting staff:', error);
        return { success: false };
    }    
}

async function createClass(semester, dept, divison) {
    try {
        const query = 'INSERT INTO class (semester, dept, division) VALUES ($1, $2, $3) RETURNING class_id';
        const values = [semester, dept, divison];
        const result = await db.query(query, values);
        return { success: true, classId: result.rows[0].class_id };
    } catch (error) {
        console.error('Error creating class:', error);
        return { success: false };
    }
}

async function getClasses() {
    try {
        const query = 'SELECT * from class';
        const result = await db.query(query);
        return result.rows;
    } catch (error) {
        console.error('Error fetching classes:', error);
        return [];
    }
}

async function updateClass(classId, semester, dept, division) {
    try {
        const query = 'UPDATE class SET semester=$1, dept=$2, division=$3 WHERE class_id=$4';
        const values = [semester, dept, division, classId];
        await db.query(query, values);
        return { success: true };
    } catch (error) {
        console.error('Error updating class:', error);
        return { success: false };
    }
}

async function deleteClass(classId){
    try{
        const query = `DELETE FROM class WHERE class_id = $1`;
        const values = [classId];
        const result = await db.query(query,values);
        if(result.rowCount>0){
            return { success: true };
        }else{
            return { success: false };
        }
    }catch(error){
        console.error('Error deleting class:', error);
        return { success: false };
    }    
}

async function createSubject(name, dept, credit) {
    try {
        const query = 'INSERT INTO subject (name, dept, credit) VALUES ($1, $2, $3) RETURNING subject_id';
        const values = [name, dept, credit];
        const result = await db.query(query, values);
        return { success: true, subjectId: result.rows[0].subject_id };
    } catch (error) {
        console.error('Error creating subject:', error);
        return { success: false };
    }
}

async function getSubjects() {
    try {
        const query = 'SELECT * from subject';
        const result = await db.query(query);
        return result.rows;
    } catch (error) {
        console.error('Error fetching subjects:', error);
        return [];
    }
}

async function updateSubject(subjectId, name, dept, credit) {
    try {
        const query = 'UPDATE subject SET name=$1, dept=$2, credit=$3 WHERE subject_id=$4';
        const values = [name, dept, credit, subjectId];
        await db.query(query, values);
        return { success: true };
    } catch (error) {
        console.error('Error updating subject:', error);
        return { success: false };
    }
}

async function deleteSubject(subjectId){ 
    try{
        const query = `DELETE FROM subject WHERE subject_id = $1`;
        const values = [subjectId];
        const result = await db.query(query,values);
        if(result.rowCount>0){
            return { success: true };
        }else{
            return { success: false };
        }
    }catch(error){
        console.error('Error deleting subject:', error);
        return { success: false };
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