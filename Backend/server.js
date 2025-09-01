const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// Connect SQLite
const db = new sqlite3.Database("./customers.db", (err) => {
  if (err) {
    console.error("Error opening database " + err.message);
  } else {
    db.run(
      `CREATE TABLE IF NOT EXISTS customers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        firstName TEXT NOT NULL,
        lastName TEXT NOT NULL,
        phone TEXT NOT NULL,
        address TEXT NOT NULL,
        city TEXT NOT NULL,
        state TEXT NOT NULL,
        pinCode TEXT NOT NULL
      )`
    );
  }
});

// API: Create Customer
app.post("/api/customers", (req, res) => {
  const { firstName, lastName, phone, address, city, state, pinCode } = req.body;

  if (!firstName || !lastName || !phone || !address || !city || !state || !pinCode) {
    return res.status(400).json({ error: "All fields are required" });
  }

  db.run(
    `INSERT INTO customers (firstName, lastName, phone, address, city, state, pinCode)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [firstName, lastName, phone, address, city, state, pinCode],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ message: "Customer created successfully", customerId: this.lastID });
    }
  );
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
