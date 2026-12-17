const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");
require("dotenv").config();
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: process.env.DB_PASSWORD,
    database: "greenroots_db"
});

// Test database
app.get("/test-db", async (req, res) => {
    try {
        const [rows] = await db.query("SELECT 1 AS result");

        res.json({
            success: true,
            message: "MySQL Connected Successfully!"
        });

    } catch (error) {
        console.log(error.message);
        res.status(500).json({
            success: false,
            message: "MySQL Connection Failed"
        });
    }
});

app.get("/test-db", async (req, res) => {
    try {
        const [rows] = await db.query("SELECT 1 AS result");

        res.json({
            message: "MySQL Connected Successfully!",
            data: rows
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Database connection failed"
        });
    }
});

// Home route
app.get("/", (req, res) => {
    res.send("GreenRoots Backend is Running!");
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`GreenRoots server running on port ${PORT}`);
});