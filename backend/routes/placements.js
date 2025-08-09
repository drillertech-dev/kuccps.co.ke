const express = require('express');
const router = express.Router();
const { getPlacement } = require('../controllers/placementsController');

router.get('/:index', getPlacement);

module.exports = router;
