const express = require('express');
const doctorsController = require('../controllers/doctors.controller');
const loadDoctor = require('../middlewares/load-doctor');

const router = express.Router();

router.get('/doctors', doctorsController.listDoctors);

router.get('/doctors/:id',
    loadDoctor,
    doctorsController.showDoctor
);

module.exports = router;