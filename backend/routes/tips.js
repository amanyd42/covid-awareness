// backend/routes/tips.js
const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM awareness_tips ORDER BY published_at DESC');
        res.json({ success: true, data: rows });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

router.get('/:category', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM awareness_tips WHERE category = ?', [req.params.category]);
        res.json({ success: true, data: rows });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;

// ============================================================

// backend/routes/centers.js (inline here for brevity)
const express2 = require('express');
const router2 = express2.Router();
const db2 = require('../config/db');

router2.get('/', async (req, res) => {
    try {
        const { city } = req.query;
        let query = 'SELECT * FROM vaccination_centers WHERE is_active = 1';
        let params = [];
        if (city) {
            query += ' AND city LIKE ?';
            params.push(`%${city}%`);
        }
        const [rows] = await db2.query(query, params);
        res.json({ success: true, data: rows });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router2;
