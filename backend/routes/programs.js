const express = require('express');
const router = express.Router();
const { listPrograms } = require('../controllers/programsController');

router.get('/', listPrograms);

module.exports = router;
