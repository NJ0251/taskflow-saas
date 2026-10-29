const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');
const { protect } = require('../middlewares/authMiddleware');

// The 'protect' middleware runs first. If it fails, the controller never fires.
router.post('/', protect, projectController.createProject);
router.get('/', protect, projectController.getProjects);

module.exports = router;