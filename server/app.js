const express = require('express');
const app = express();
const cors = require("cors");
const path = require("path");
require("dotenv").config();
const port = process.env.PORt || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended : true}));

// const studentRoutes = require("../routes/studentRoutes");
// const staffRoutes = require("../routes/staffRoutes");
// const adminRoutes = require("../routes/adminRoutes");
const authRoutes = require("./routes/authRoutes");

require("./config/db");

// app.use("/student",studentRoutes);
// app.use("/staff",staffRoutes);
// app.use("/admin",adminRoutes);
app.use("/auth",authRoutes);

app.use(express.static(path.join(__dirname, "../client")));


app.listen(port, () => {
    console.log(`Listening on port: ${port}`);
});

module.exports = app;