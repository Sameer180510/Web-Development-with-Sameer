// Step 1: Import required modules
const express = require('express'); // For backend server & routes
const mongoose = require('mongoose'); // MongoDB ORM
const app = express();
const port = 3000;
// Step 2: Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/companyDB', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});
// Step 3: Define Employee schema
const employeeSchema = new mongoose.Schema({
    name: String,
    salary: Number,
    language: String,
    city: String,
    isManager: Boolean,
});
// Step 4: Create Mongoose model
const Employee = mongoose.model('Employee', employeeSchema);
// Step 5: Arrays for random data
const names = ['Harry', 'Sally', 'John'];
const languages = ['Python', 'JavaScript', 'Java'];
const cities = ['New York', 'London', 'Tokyo'];
// Step 6: Route to generate data
app.get('/generate-data', async (req, res) => {
    try {
        // Clear existing collection
        await Employee.deleteMany({});
        // Generate 10 dummy employee records
        const employees = [];
        for (let i = 0; i < 10; i++) {
            const randomName = names[Math.floor(Math.random() * names.length)];
            const randomSalary = Math.floor(Math.random() * 100000) + 40000; //   40000–140000

            const randomLanguage = languages[Math.floor(Math.random() *
                languages.length)];
            const randomCity = cities[Math.floor(Math.random() *
                cities.length)];
            const isManager = Math.random() < 0.5; // 50% chance
            employees.push({
                name: randomName,
                salary: randomSalary,
                language: randomLanguage,
                city: randomCity,
                isManager,
            });
        }
        // Insert records into MongoDB
        await Employee.insertMany(employees);
        res.send(' Dummy data generated successfully!');
    } catch (err) {
        res.status(500).send(' Error generating data: ' + err);
    }
});
// Step 7: Start server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
