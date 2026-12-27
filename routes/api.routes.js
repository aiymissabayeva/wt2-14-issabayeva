const express = require('express');
const doctorsController = require('../controllers/doctors.controller');
const calculatorController = require('../controllers/calculator.controller');
const validate = require('../middlewares/validate');
const doctorSchema = require('../models/doctor.schema');
const appointmentsController = require('../controllers/appointments.controller');
const appointmentSchema = require('../models/appointment.schema');
const reportsController = require('../controllers/reports.controller');
const externalController = require('../controllers/external.controller');

const router = express.Router();

router.get('/doctors', doctorsController.listDoctors);

router.get('/doctors/:id',
    doctorsController.showDoctorApi
);

router.post('/doctors',
    validate(doctorSchema),
    doctorsController.createDoctorApi
);

router.put('/doctors/:id',
    validate(doctorSchema),
    doctorsController.updateDoctorApi
);

router.delete('/doctors/:id',
    doctorsController.deleteDoctorApi
);

router.get('/doctors/:id/appointments',
    doctorsController.listAppointmentsApi
);

router.post('/doctors/:id/appointments',
    validate(appointmentSchema),
    appointmentsController.createAppointmentApi
);

router.get('/reports/doctor-statistics',
    reportsController.doctorStatistics
);

router.get('/external/drugs',
    externalController.getDrugInfo
);

router.get('/calculate', calculatorController.calculate);

module.exports = router;