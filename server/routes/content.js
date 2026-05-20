const express = require('express');
const router = express.Router();
const contentController = require('../controllers/contentController');

router.get('/', contentController.getAllContent);
router.get('/filters', contentController.getFilters);
router.get('/:id', contentController.getContentById);

module.exports = router;