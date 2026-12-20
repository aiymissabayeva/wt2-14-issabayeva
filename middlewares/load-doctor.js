const doctorsService = require('../services/doctors.service');

async function loadDoctor(req, res, next) {
    const doctor = await doctorsService.getDoctorById(req.params.id);

    if (!doctor) {
        const error = new Error('Doctor not found.');
        error.status = 404;
        return next(error);
    }

    req.item = doctor;
    res.locals.item = doctor;

    next();
}

module.exports = loadDoctor;