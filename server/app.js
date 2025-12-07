const express = require('express');
const app = express();
const cors = require("cors");
const path = require("path");
const port = process.env.port || 3000;

app.use(cors);
app.use(express.json);
app.use(express.urlencoded({extended : true}));

const studentRoutes = require("./routes/studentRoutes");
const staffRoutes = require("./routes/staffRoutes");
const adminRoutes = require("./routes/adminRoutes");
const authRoutes = require("./routes/authRoutes");

require("./config/db");

app.use(express.static(path.join(__dirname, "../client")));
app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../client/index.html"));
});

app.use("/student",studentRoutes);
app.use("/staff",staffRoutes);
app.use("/admin",adminRoutes);
app.use("/auth",authRoutes);

app.listen(port, () => {
    console.log(`Listening on port: ${port}`);
});

module.exports = app;