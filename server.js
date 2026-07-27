const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is Running...");
});

app.post("/register", (req, res) => {

  const { fullName, email, phone, college, batch } = req.body;

  const sql =
    "INSERT INTO interns (fullName, email, phone, college, batch) VALUES (?, ?, ?, ?, ?)";

  db.query(
    sql,
    [fullName, email, phone, college, batch],
    (err, result) => {

      if (err) {
        console.log(err);
        return res.status(500).send("Error saving intern");
      }

      res.send("Intern Registered Successfully");
    }
  );
});

app.get("/interns", (req, res) => {
  const sql = "SELECT * FROM interns";

  db.query(sql, (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).send("Error fetching interns");
    }

    res.json(result);
  });
});

app.put("/interns/:id", (req, res) => {
  const { id } = req.params;
  const { fullName, email, phone, college, batch } = req.body;

  const sql =
    "UPDATE interns SET fullName=?, email=?, phone=?, college=?, batch=? WHERE id=?";

  db.query(
    sql,
    [fullName, email, phone, college, batch, id],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).send("Error updating intern");
      }

      res.send("Intern Updated Successfully");
    }
  );
});

app.delete("/interns/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM interns WHERE id=?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).send("Error deleting intern");
    }

    res.send("Intern Deleted Successfully");
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});