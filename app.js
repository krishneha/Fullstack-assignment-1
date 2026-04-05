const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

const app = express();
app.use(express.static(__dirname));
app.use(bodyParser.json());

// 1. Connect to your MongoDB (The URL matches your Compass setup)
mongoose.connect('mongodb://localhost:27017/PlacementDB')
    .then(() => console.log('Connected to MongoDB Successfully!'))
    .catch(err => console.error('Connection Error:', err));

// 2. Create a Schema (Matches the fields you entered in Compass)
const studentSchema = new mongoose.Schema({
    studentName: String,
    company: String,
    package: String,
    status: String
});

// 3. Create the Model
const Student = mongoose.model('Student', studentSchema);

// 4. GET Route: Fetch data from MongoDB
app.get('/get-students', async (req, res) => {
    try {
        const students = await Student.find(); // This gets everything from your 'students' collection
        res.json(students);
    } catch (err) {
        res.status(500).send(err);
    }
});

// 5. POST Route: Add a new student via code
app.post('/add-student', async (req, res) => {
    try {
        const newStudent = new Student(req.body);
        await newStudent.save();
        res.status(201).send("Student added to Database!");
    } catch (err) {
        res.status(400).send(err);
    }
});

// Add this to handle the home page "/"
app.get('/', (req, res) => {
    res.send("Welcome to the Student Placement Portal! Go to /get-students to see records.");
});

// This tells Express to serve your HTML, CSS, and JS files automatically

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});