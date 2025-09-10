const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
const path = require('path');

const app = express();

app.use(express.static(path.join(__dirname, "public")));
app.use(cors());
app.use(express.json());

const port = 5000;

// Database Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "students"
});

db.connect((err) => {
    if (err) {
        console.error("Database connection failed: " + err);
        return;
    }
    console.log("Connected to MySQL Database");
});

// Add Student API
app.post('/add_user', (req, res) => {
    const sql = "INSERT INTO student_details (name, email, gender) VALUES (?, ?, ?)";
    const values = [req.body.name, req.body.email, req.body.gender];

    db.query(sql, values, (err, result) => {
        if (err) {
            console.error("Error inserting student:", err);
            return res.json({ message: 'Something unexpected occurred: ' + err });
        }
        return res.json({ success: "Student added successfully" });
    });
});

// Get All Students API
app.get("/students", (req, res) => {
    const sql = "SELECT * FROM student_details";
    db.query(sql, (err, result) => {
        if (err) {
            console.error("Error fetching students:", err);
            return res.json({ message: "Server error" });
        }
        return res.json(result);
    });
});

// Get Single Student API
app.get("/get_student/:id", (req, res) => {
    const id = req.params.id;
    const sql = "SELECT * FROM student_details WHERE id=?";
    
    db.query(sql, [id], (err, result) => {
        if (err) {
            console.error("Error fetching student:", err);
            return res.json({ message: "Server error" });
        }
        return res.json(result);
    });
});



// Delete Server
app.delete('/delete_student/:id', (req, res) => {
    const { id } = req.params;
    const sql = "DELETE FROM student_details WHERE id = ?";
    
    db.query(sql, [id], (err, result) => {
        if (err) return res.json({ message: "Error deleting student: " + err });
        return res.json({ success: "Student deleted successfully" });
    });
});


// Edit
app.put("/edit_user/:id", (req, res) => {  // Change POST to PUT
    const id = req.params.id;
    const sql =
      "UPDATE student_details SET `name`=?, `email`=?, `age`=?, `gender`=? WHERE id=?";
    const values = [
      req.body.name,
      req.body.email,
      req.body.age,
      req.body.gender,
      id,
    ];
    db.query(sql, values, (err, result) => {
      if (err) return res.json({ message: "Error updating student: " + err });
      return res.json({ success: "Student updated successfully" });
    });
  });
  


// Start Server
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});