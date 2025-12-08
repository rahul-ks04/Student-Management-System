const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const authModel = require('./models/authModel');

async function register(req,res){
    try{
        const { username, password } = req.body;
        const hashedPassword = bcrypt.hash(password, 10);
        const result = authModel.createUser(username, hashedPassword);
        return res.status(201).json({ message: "User registered successfully", userId: result.id });
    }
    catch(err){
        return res.status(500).json({ error: "Registration failed" });
    }
}

async function login(req,res){
    try{
        const{email,password} = req.body;
        const user = await authModel.findUserByEmail(email);
        if(!user){
            return res.status(404).json({ error: "User not found" });
        }
        const match = bcrypt.compare(password,user.password);
        if(!match){
            return res.status(401).json({ error: "Invalid credentials" });
        }

        const access_token = jwt.sign({ userId: user.id, role: user.role }, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '15m' });
        const refresh_token = jwt.sign({ userId: user.id, role: user.role }, process.env.REFRESH_TOKEN_SECRET, { expiresIn: '7d' });
        await authModel.storeRefreshToken(user.id, refresh_token);
        return res.status(200).json({ access_token, refresh_token });
    }
    catch(err){
        return res.status(500).json({ error: "Login failed" });s
    }
}

async function refreshToken(req,res){
    try{
        const {token} = req.body;
        if(!token) res.sendstatus(401).json({ error: "No token provided" });
        const stored = await authModel.findRefreshToken(token);
        if(!stored) return res.status(403).json({ error: "Invalid refresh token" });

        jwt.verify(token, process.env.REFRESH_TOKEN_SECRET, (err, user) => {
            if(err) return res.status(403).json({ error: "Token verification failed" });
            const new_access_token = jwt.sign({ userId: user.userId, role: user.role }, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '15m' });
            return res.status(200).json({ access_token: new_access_token });
        });
    }
    catch(err){
        return res.status(500).json({ error: "Token refresh failed" });
    }
}

async function logout(req,res){
    try{
        const { token } = req.body;
        await authModel.deleteRefreshToken(token);
        return res.status(200).json({ message: "Logged out successfully" });
    }
    catch(err){
        return res.status(500).json({ error: "Logout failed" });
    }
}

module.exports = {
    register,
    login,
    refreshToken,
    logout
}