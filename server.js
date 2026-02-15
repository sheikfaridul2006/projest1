// server.js
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Temporary in-memory storage
const users = []; // { email: "abc@example.com", password: "123456" }

// Signup route
app.post('/signup', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ success: false, message: "Email and password required" });
    }

    // Check if email already exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
        return res.status(400).json({ success: false, message: "Email already registered" });
    }

    // Save user in memory
    users.push({ email, password });
    console.log("Users in memory:", users);

    res.json({ success: true, message: "Signup successful, please login" });
});

// Login route
app.post('/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ success: false, message: "Email and password required" });
    }

    // Check credentials
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
        return res.status(400).json({ success: false, message: "Invalid email or password" });
    }

    res.json({ success: true, message: "Login successful" });
});

// Start server
app.listen(3000, () => {
    console.log('Server running on port 4000');
});
