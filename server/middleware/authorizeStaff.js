function authorizeAdmin(req, res, next) {
    if (!req.user) {
        return res.status(401).json({ error: "Unauthorized: No user data found" });
    }
    if (req.user.role !== "staff") {
        return res.status(403).json({ error: "Forbidden: Staff access only" });
    }
    next();
}

module.exports = { authorizeStaff };