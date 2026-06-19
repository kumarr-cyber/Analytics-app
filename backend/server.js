const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Get all analytics data
app.get("/api/analytics", (req, res) => {

    const sql = "SELECT * FROM analytics";

    db.query(sql, (error, result) => {

        if (error) {
            console.log("Database error:", error);
            return res.status(500).json(error);
        }

        res.json(result);

    });

});

// Start server
app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});