// backend/routes/symptoms.js
const express = require('express');
const router = express.Router();
const db = require('../config/db');

// POST /api/symptoms - Submit symptom report
router.post('/', async (req, res) => {
    try {
        const { name, age, gender, fever, cough, shortness_of_breath, fatigue,
            body_ache, loss_of_taste, sore_throat, severity, notes } = req.body;

        const [result] = await db.query(
            `INSERT INTO symptom_reports 
            (name, age, gender, fever, cough, shortness_of_breath, fatigue, body_ache, loss_of_taste, sore_throat, severity, notes)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [name, age, gender, fever || 0, cough || 0, shortness_of_breath || 0,
             fatigue || 0, body_ache || 0, loss_of_taste || 0, sore_throat || 0, severity || 'Mild', notes || null]
        );

        res.status(201).json({ success: true, message: 'Symptom report submitted!', id: result.insertId });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// GET /api/symptoms - Get all symptom reports
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM symptom_reports ORDER BY reported_at DESC LIMIT 50');
        res.json({ success: true, data: rows });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
