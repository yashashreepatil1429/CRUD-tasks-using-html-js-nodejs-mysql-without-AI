const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "crudnodejs"
});

let dbConnected = false;
const dbUnavailableCodes = new Set([
    "ECONNREFUSED",
    "ECONNRESET",
    "ETIMEDOUT",
    "PROTOCOL_CONNECTION_LOST",
    "PROTOCOL_ENQUEUE_AFTER_FATAL_ERROR"
]);

db.connect((err) => {
    if (err) {
        console.error("MySQL connection failed:", err.message);
        return;
    }

    dbConnected = true;
    console.log("MySQL connected");
});

app.post("/register", async (req, res) => {
    try {
        const body = req.body || {};
        const { firstname, lastname, password } = body;
        const email = body.email || body.emailid;

        if (
            typeof firstname !== "string" ||
            typeof lastname !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string" ||
            !firstname.trim() ||
            !lastname.trim() ||
            !email.trim() ||
            !password.trim() ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ) {
            return res.status(400).json({ message: "Valid first name, last name, email, and password are required." });
        }

        if (!dbConnected) {
            return res.status(503).json({ message: "Database is unavailable. Please try again later." });
        }

        const sql = "INSERT INTO users (firstname, lastname, emailid, password) VALUES (?, ?, ?, ?)";
        const [result] = await db.promise().query(sql, [
            firstname.trim(),
            lastname.trim(),
            email.trim(),
            password
        ]);

        return res.status(201).json({
            message: "User registered successfully.",
            id: result.insertId
        });
    } catch (err) {
        if (err.code === "ER_DUP_ENTRY") {
            return res.status(409).json({ message: "An account with that email already exists." });
        }

        if (dbUnavailableCodes.has(err.code)) {
            dbConnected = false;
            console.error("MySQL connection lost:", err.message);
            return res.status(503).json({ message: "Database is unavailable. Please try again later." });
        }

        console.error("Registration failed:", err);
        return res.status(500).json({ message: "Could not register the user." });
    }
});

app.use((req, res) => {
    res.status(404).json({ message: "Route not found." });
});

app.use((err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ message: "Request body must contain valid JSON." });
    }

    console.error("Request failed:", err);
    return res.status(500).json({ message: "Internal server error." });
});

app.listen(3001, () => {
    console.log("Server running on port 3001");
});
