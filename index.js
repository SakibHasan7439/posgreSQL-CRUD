const express = require('express');
const cors = require('cors');
const { Pool } = require("pg");

const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'postgres',
    password: 'postGrePass',
    port: 5432
});

// create user
app.post("/users", async(req, res) =>{
    try {
        const { name, email } = req.body;
        const result = await pool.query(
            "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *",
            [name, email]
        );

        res.json(result.rows[0]);

    } catch (error) {
        res.status(500).send('server error');
    }
})

// get all users
app.get("/users", async(req, res) => {
    try {
        const result = await pool.query("SELECT * FROM users");
        res.json(result.rows);

    } catch (error) {
        res.status(500).send('server error');
    }
});

app.get("/users/:id", async(req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            "SELECT * FROM users WHERE id = $1",
            [id]
        );
        res.json(result.rows[0]);
        
    } catch (error) {
        res.status(500).send('server error');
    }
})

// Delete a user
app.delete("/users/:id", async(req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            "DELETE FROM users WHERE id = $1", [id]
        );

        if(result.rowCount === 0){
            return res.status(404).json({message: "user not found!"})
        }else {
            res.json({message: "user deleted successfully"});
        }
    } catch (error) {
        console.error(error);
        res.status(500).send("Server Error");
    }
})

app.get("/", (req, res) => {
    res.send("postGres + express are running side by side...")
})

app.listen(3000, () => console.log("Server started on port 3000"));