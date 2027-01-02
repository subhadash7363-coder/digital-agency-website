// =========================================
// 1. IMPORT REQUIRED PACKAGES
// =========================================
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 5000;

// =========================================
// 2. MIDDLEWARE SETUP
// =========================================
app.use(cors());          // Allows Frontend requests from different ports
app.use(express.json());  // Parses incoming JSON data

// =========================================
// 3. LOCAL MONGODB DATABASE CONNECTION
// =========================================
const MONGO_URI = "mongodb://127.0.0.1:27017/digitalAgencyDB";

mongoose.connect(MONGO_URI)
    .then(() => console.log("✅ Connected to Local MongoDB Successfully!"))
    .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// =========================================
// 4. DATABASE SCHEMA & MODEL (Contact Messages)
// =========================================
const contactSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});
// DELETE Route: Delete a specific message by ID from Admin Dashboard
app.delete('/api/contact/:id', async (req, res) => {
    try {
        await Contact.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: "Message deleted!" });
    } catch (error) {
        res.status(500).json({ success: false, error: "Failed to delete" });
    }
});

const Contact = mongoose.model('Contact', contactSchema);

// =========================================
// 5. API ROUTES (GET & POST Endpoints)
// =========================================
// Root Test Route
app.get('/', (req, res) => {
    res.send("🚀 Digital Agency Backend API is Running!");
});

// POST Route: Save a new contact message to Local MongoDB
app.post('/api/contact', async (req, res) => {
    try {
        const { name, email, message } = req.body;
        const newContact = new Contact({ name, email, message });
        await newContact.save();
        res.status(201).json({ success: true, message: "Message saved in MongoDB!" });
    } catch (error) {
        res.status(500).json({ success: false, error: "Failed to save message" });
    }
});

// GET Route: Fetch all saved messages from MongoDB
app.get('/api/contact', async (req, res) => {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.json(messages);
});

// =========================================
// 6. START THE EXPRESS SERVER
// =========================================
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
