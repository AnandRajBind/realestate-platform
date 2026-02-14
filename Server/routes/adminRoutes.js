const express = require('express');
const router = express.Router();
const { loginAdmin, logoutAdmin } = require('../controllers/adminController');
const { updateContent } = require('../controllers/contentController');
const { isAuthenticated } = require('../middleware/auth');

// Admin authentication routes
router.post('/login', loginAdmin);
router.post('/logout', isAuthenticated, logoutAdmin);

// Admin content management routes
router.put('/content', isAuthenticated, updateContent);

module.exports = router;
