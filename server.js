require("dotenv").config();
const dns 
= require("dns");

dns.setServers(["1.1.1.1", "8.8.8.8"]);

const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();

app.use(express.json());

const uri = process.env.MONGO_URI;

const client = new MongoClient(uri);

let students;

async function connectDB() {
    await client.connect();

    const database = client.db("collegeDB");
    students = database.collection("students");

    console.log("MongoDB connected");
}

// Home route
app.get("/", (req, res) => {
    res.send("Student REST API is running");
});

// GET all students
app.get("/students", async (req, res) => {
    const data = await students.find().toArray();
    res.json(data);
});

// POST student
app.post("/students", async (req, res) => {
    const student = req.body;

    const result = await students.insertOne(student);

    res.json({
        message: "Student added successfully",
        id: result.insertedId
    });
});

// GET student by ID
app.get("/students/:id", async (req, res) => {
    const student = await students.findOne({
        _id: new ObjectId(req.params.id)
    });

    res.json(student);
});

// PUT student
app.put("/students/:id", async (req, res) => {
    await students.updateOne(
        { _id: new ObjectId(req.params.id) },
        { $set: req.body }
    );

    res.json({
        message: "Student updated successfully"
    });
});

// DELETE student
app.delete("/students/:id", async (req, res) => {
    await students.deleteOne({
        _id: new ObjectId(req.params.id)
    });

    res.json({
        message: "Student deleted successfully"
    });
});

connectDB().then(() => {
    app.listen(3000, () => {
        console.log("Server running on port 3000");
    });
});