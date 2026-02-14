const express = require('express');
const router = express.Router();
const { getContent } = require('../controllers/contentController');

// Public route to get website content
router.get('/', getContent);

module.exports = router;
