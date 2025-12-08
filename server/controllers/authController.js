const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const authModel = require("../models/authModel");

async function register(req, res) {
    try {
        const { username, password, role } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await authModel.createUser(username, hashedPassword, role);
        return res.status(201).json("User registered successfully");
        
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: err.message });
    }
}

async function login(req, res) {
    try {
        const { username, password } = req.body;
        const user = await authModel.findUserByUsername(username);
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(401).json({ error: "Invalid credentials" });
        }

        const access_token = jwt.sign(
            { user_id: user.user_id, username: user.username, role: user.role },
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: "15m" }
        );

        const refresh_token = jwt.sign(
            { user_id: user.user_id},
            process.env.REFRESH_TOKEN_SECRET,
            { expiresIn: "7d" }
        );

        await authModel.storeRefreshToken(user.user_id, refresh_token);

        return res.status(200).json({ access_token, refresh_token });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Login failed" });
    }
}

async function refreshToken(req, res) {
    try {
        const { token } = req.body;

        if (!token) {
            return res.status(401).json({ error: "No token provided" });
        }

        const stored = await authModel.findRefreshToken(token);
        if (!stored) {
            return res.status(403).json({ error: "Invalid refresh token" });
        }

        jwt.verify(token, process.env.REFRESH_TOKEN_SECRET, async (err, payload) => {
            if (err) {
                return res.status(403).json({ error: "Token verification failed" });
            }
            const user = await authModel.findUserById(payload.user_id);
            const new_access_token = jwt.sign(
                { user_id: user.user_id, username: user.username, role: user.role },
                process.env.ACCESS_TOKEN_SECRET,
                { expiresIn: "15m" }
            );

            return res.status(200).json({ access_token: new_access_token });
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Token refresh failed" });
    }
}

async function logout(req, res) {
    try {
        const { token } = req.body;

        await authModel.deleteRefreshToken(token);

        return res.status(200).json({ message: "Logged out successfully" });
    } catch (err) {
        return res.status(500).json({ error: "Logout failed" });
    }
}

module.exports = {
    register,
    login,
    refreshToken,
    logout
};
