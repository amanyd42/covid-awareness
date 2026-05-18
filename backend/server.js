// backend/server.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// ─── Middleware ───────────────────────────────────
app.use(cors({
    origin: ['http://127.0.0.1:5500', 'http://localhost:5500', 'http://localhost:3000', '*'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ─── Routes ──────────────────────────────────────
app.use('/api/auth',     require('./routes/auth'));
app.use('/api/stats',    require('./routes/stats'));
app.use('/api/symptoms', require('./routes/symptoms'));
app.use('/api/tips',     require('./routes/tips'));
app.use('/api/centers',  require('./routes/centers'));
app.use('/api/contact',  require('./routes/contact'));

// ─── Root ─────────────────────────────────────────
app.get('/', (req, res) => {
    res.json({
        message: '🦠 COVID Awareness API is running!',
        version: '1.0.0',
        endpoints: {
            auth:     '/api/auth/register | /api/auth/login',
            stats:    '/api/stats | /api/stats/summary',
            symptoms: '/api/symptoms',
            tips:     '/api/tips',
            centers:  '/api/centers?city=Delhi',
            contact:  '/api/contact'
        }
    });
});

// ─── 404 Handler ──────────────────────────────────
app.use((req, res) => {
    res.status(404).json({ success: false, message: 'Route not found' });
});

// ─── Error Handler ────────────────────────────────
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
});

// ─── Start ────────────────────────────────────────
app.listen(PORT, () => {
    console.log(`\n🚀 COVID Awareness Server running at http://localhost:${PORT}`);
    console.log(`📊 API Base URL: http://localhost:${PORT}/api`);
    console.log(`\nAvailable Routes:`);
    console.log(`  POST   /api/auth/register`);
    console.log(`  POST   /api/auth/login`);
    console.log(`  GET    /api/stats`);
    console.log(`  GET    /api/stats/summary`);
    console.log(`  POST   /api/symptoms`);
    console.log(`  GET    /api/tips`);
    console.log(`  GET    /api/centers`);
    console.log(`  POST   /api/contact\n`);
});
