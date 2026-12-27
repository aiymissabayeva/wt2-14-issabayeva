const express = require('express');
const prescriptionController = require('../controllers/prescription.controller');

const router = express.Router();

router.get('/', prescriptionController.showPrescription);

module.exports = router;