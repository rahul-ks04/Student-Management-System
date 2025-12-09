const db = require('../config/db');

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

module.exports = {
    createStaff
};