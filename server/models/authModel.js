const db = require("../config/db");

async function createUser(username, hashedPassword, role) {
    const query = `INSERT INTO users(username,password,role) VALUES ($1,$2,$3) returning *`;
    const values = [username, hashedPassword, role];
    const result = await db.query(query, values);
    return result.rows[0];
}

async function findUserByUsername(username) {
    const query = `SELECT * FROM users WHERE username=$1`;
    const values = [username];
    const result = await db.query(query, values);
    return result.rows[0];
}

async function storeRefreshToken(userId, refreshToken) {
    const query = `INSERT INTO REFRESH_TOKENS (user_id, token) VALUES ($1, $2)`;
    const values = [userId, refreshToken];
    await db.query(query, values);
}

async function findRefreshToken(token) {
    const query = `SELECT * FROM REFRESH_TOKENS WHERE token=$1`;
    const values = [token];
    const result = await db.query(query, values);
    return result.rows[0];
}

async function findUserById(user_id) {
    const query = "SELECT * FROM users WHERE user_id = $1";
    const values = [user_id];
    const result = await db.query(query, values);
    return result.rows[0];
}

async function deleteRefreshToken(token) {
    const query = `DELETE FROM REFRESH_TOKENS WHERE token=$1`;
    const values = [token];
    await db.query(query, values);
}

module.exports = {
    createUser,
    findUserByUsername,
    storeRefreshToken,
    findRefreshToken,
    findUserById,
    deleteRefreshToken
};