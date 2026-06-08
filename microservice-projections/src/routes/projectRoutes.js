const express = require('express');
const projectController = require('../controllers/projectController');

const router = express.Router();
router.get('/films', projectController.getAllFilms);
router.get('/planning', projectController.getPlanning);
module.exports = router;