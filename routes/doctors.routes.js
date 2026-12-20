const express = require('express');
const controller = require('../controllers/doctors.controller');
const loadDoctor = require('../middlewares/load-doctor');
const validate = require('../middlewares/validate');
const doctorSchema = require('../models/doctor.schema');

const router = express.Router();

router.get('/', controller.listDoctors);

router.get('/new', controller.newDoctorForm);

router.post('/',
    controller.prepareForm,
    validate(doctorSchema),
    controller.createDoctor
);

router.get('/:id', loadDoctor, controller.showDoctor);

router.get('/:id/edit',
    loadDoctor,
    controller.editDoctorForm
);

router.post('/:id',
    loadDoctor,
    controller.prepareForm,
    validate(doctorSchema),
    controller.updateDoctor
);

router.post('/:id/delete',
    loadDoctor,
    controller.deleteDoctor
);

module.exports = router;