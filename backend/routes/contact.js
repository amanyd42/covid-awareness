// backend/routes/contact.js
const express = require('express');
const router = express.Router();
const db = require('../config/db');

// POST /api/contact - Submit contact/help request
router.post('/', async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;
        if (!name || !email || !message) {
            return res.status(400).json({ success: false, message: 'Name, email and message are required.' });
        }
        await db.query(
            'INSERT INTO contact_requests (name, email, subject, message) VALUES (?, ?, ?, ?)',
            [name, email, subject || 'General Inquiry', message]
        );
        res.status(201).json({ success: true, message: 'Your message has been sent! We will get back to you shortly.' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// GET /api/contact - Get all contact requests (admin)
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM contact_requests ORDER BY submitted_at DESC');
        res.json({ success: true, data: rows });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
