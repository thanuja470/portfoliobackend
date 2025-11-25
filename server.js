const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",       
    password: "thanuja",         
    database: "portfolio"
});

db.connect(err => {
    if (err) {
        console.log("MySQL Connection Error:", err);
        return;
    }
    console.log("Connected to MySQL Database");
});

// Contact route
app.post("/contact", (req, res) => {
    const { name, email, message } = req.body;

    const query = "INSERT INTO messages (name, email, message) VALUES (?, ?, ?)";

    db.query(query, [name, email, message], (err, result) => {
        if (err) {
            console.log("Insert Error:", err);
            return res.status(500).json({ message: "Database error" });
        }

        res.json({ message: "Message stored in database successfully!" });
    });
});

// Start server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
