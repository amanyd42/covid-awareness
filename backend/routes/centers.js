// backend/routes/centers.js
const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET /api/centers - Get all vaccination centers (optionally filter by city)
router.get('/', async (req, res) => {
    try {
        const { city } = req.query;
        let query = 'SELECT * FROM vaccination_centers WHERE is_active = 1';
        let params = [];
        if (city) {
            query += ' AND city LIKE ?';
            params.push(`%${city}%`);
        }
        const [rows] = await db.query(query, params);
        res.json({ success: true, data: rows });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
