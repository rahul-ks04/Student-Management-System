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

module.exports = {
    createStaff,
    getStaff,
    updateStaff,
    deleteStaff
};