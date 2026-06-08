const express = require('express');
const filmController = require('../controllers/filmController');

const router = express.Router();
router.post('/', filmController.createFilm);


module.exports = router;