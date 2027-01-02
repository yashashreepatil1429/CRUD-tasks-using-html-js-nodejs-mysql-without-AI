const express = require("express");
const mysql = require("mysql2");
const path = require("path");
// const cors = require("cors");

const app = express();
// app.use(cors());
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

app.get("/users", async (req, res) => {
    try {
        if (!dbConnected) {
            return res.status(503).json({ message: "Database is unavailable. Please try again later." });
        }
        const sql = "SELECT id, firstname, lastname, emailid FROM users";
        const [rows] = await db.promise().query(sql);
        return res.status(200).json(rows);
    } catch (err) {
        if (dbUnavailableCodes.has(err.code)) {
            dbConnected = false;
            console.error("MySQL connection lost:", err.message);
            return res.status(503).json({ message: "Database is unavailable. Please try again later." });
        }

        console.error("Could not retrieve users:", err);
        return res.status(500).json({ message: "Could not retrieve users." });
    }
});

app.get("/users/:id", async (req, res) => {
    const userId = req.params.id;
    if (!/^[1-9]\d*$/.test(userId) || !Number.isSafeInteger(Number(userId))) {
        return res.status(400).json({ message: "A valid user ID is required." });
    }

    try {
        if (!dbConnected) {
            return res.status(503).json({ message: "Database is unavailable. Please try again later." });
        }

        const sql = "SELECT id, firstname, lastname, emailid FROM users WHERE id = ?";
        const [rows] = await db.promise().query(sql, [userId]);
        if (rows.length === 0) {
            return res.status(404).json({ message: "User not found." });
        }

        return res.status(200).json(rows[0]);
    } catch (err) {
        if (dbUnavailableCodes.has(err.code)) {
            dbConnected = false;
            console.error("MySQL connection lost:", err.message);
            return res.status(503).json({ message: "Database is unavailable. Please try again later." });
        }

        console.error("Could not retrieve user:", err);
        return res.status(500).json({ message: "Could not retrieve the user." });
    }
});

app.put("/users/:id", async (req, res) => {
    const userId = req.params.id;
    if (!/^[1-9]\d*$/.test(userId) || !Number.isSafeInteger(Number(userId))) {
        return res.status(400).json({ message: "A valid user ID is required." });
    }

    const body = req.body || {};
    const { firstname, lastname } = body;
    const email = body.emailid || body.email;
    if (
        typeof firstname !== "string" ||
        typeof lastname !== "string" ||
        typeof email !== "string" ||
        !firstname.trim() ||
        !lastname.trim() ||
        !email.trim() ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
        return res.status(400).json({ message: "Valid first name, last name, and email are required." });
    }

    try {
        if (!dbConnected) {
            return res.status(503).json({ message: "Database is unavailable. Please try again later." });
        }

        const sql = "UPDATE users SET firstname = ?, lastname = ?, emailid = ? WHERE id = ?";
        const [result] = await db.promise().query(sql, [
            firstname.trim(),
            lastname.trim(),
            email.trim(),
            userId
        ]);

        if (result.affectedRows === 0) {
            const [rows] = await db.promise().query("SELECT id FROM users WHERE id = ?", [userId]);
            if (rows.length === 0) {
                return res.status(404).json({ message: "User not found." });
            }
        }

        return res.status(200).json({ message: "User updated successfully." });
    } catch (err) {
        if (err.code === "ER_DUP_ENTRY") {
            return res.status(409).json({ message: "An account with that email already exists." });
        }

        if (dbUnavailableCodes.has(err.code)) {
            dbConnected = false;
            console.error("MySQL connection lost:", err.message);
            return res.status(503).json({ message: "Database is unavailable. Please try again later." });
        }

        console.error("Could not update user:", err);
        return res.status(500).json({ message: "Could not update the user." });
    }
});

app.delete("/users/:id", async (req, res) => {
    const userId = req.params.id;
    if (!/^[1-9]\d*$/.test(userId) || !Number.isSafeInteger(Number(userId))) {
        return res.status(400).json({ message: "A valid user ID is required." });
    }

    try {
        if (!dbConnected) {
            return res.status(503).json({ message: "Database is unavailable. Please try again later." });
        }

        const [result] = await db.promise().query("DELETE FROM users WHERE id = ?", [userId]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "User not found." });
        }

        return res.status(200).json({ message: "User deleted successfully." });
    } catch (err) {
        if (dbUnavailableCodes.has(err.code)) {
            dbConnected = false;
            console.error("MySQL connection lost:", err.message);
            return res.status(503).json({ message: "Database is unavailable. Please try again later." });
        }

        console.error("Could not delete user:", err);
        return res.status(500).json({ message: "Could not delete the user." });
    }
});

app.get("/", (req, res) => {
    return res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/script.js", (req, res) => {
    return res.sendFile(path.join(__dirname, "script.js"));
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
