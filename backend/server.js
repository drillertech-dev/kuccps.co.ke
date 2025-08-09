require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./db');

const authRoutes = require('./routes/auth');
const programsRoutes = require('./routes/programs');
const placementsRoutes = require('./routes/placements');
const contactRoutes = require('./routes/contact');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// API
app.use('/api/auth', authRoutes);
app.use('/api/programs', programsRoutes);
app.use('/api/placements', placementsRoutes);
app.use('/api/contact', contactRoutes);

// serve frontend static (optional - for serving built frontend)
app.use('/', express.static(path.join(__dirname, '..', 'frontend')));

app.listen(PORT, ()=>console.log(`Server running on port ${PORT}`));
