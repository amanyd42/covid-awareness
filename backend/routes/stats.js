// backend/routes/stats.js
const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET /api/stats - Get all COVID stats
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT * FROM covid_stats ORDER BY total_cases DESC'
        );
        res.json({ success: true, data: rows });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// GET /api/stats/summary - Get total summary
router.get('/summary', async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT 
                SUM(total_cases) as total_cases,
                SUM(active_cases) as active_cases,
                SUM(recovered) as recovered,
                SUM(deaths) as deaths,
                SUM(vaccinated) as vaccinated
             FROM covid_stats`
        );
        res.json({ success: true, data: rows[0] });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// POST /api/stats - Add new stat entry
router.post('/', async (req, res) => {
    try {
        const { country, state_city, total_cases, active_cases, recovered, deaths, vaccinated, reported_date } = req.body;
        const [result] = await db.query(
            'INSERT INTO covid_stats (country, state_city, total_cases, active_cases, recovered, deaths, vaccinated, reported_date) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [country, state_city, total_cases, active_cases, recovered, deaths, vaccinated, reported_date]
        );
        res.status(201).json({ success: true, message: 'Stats added!', id: result.insertId });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
