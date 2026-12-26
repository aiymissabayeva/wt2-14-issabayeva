const appointmentsRepository = require('../models/appointments.repository');
const doctorsRepository = require('../models/doctors.repository');

async function createAppointment(doctorId, input) {
    const doctor = await doctorsRepository.findById(doctorId);

    if (!doctor) {
        const error = new Error('Doctor not found.');
        error.status = 404;
        throw error;
    }

    return appointmentsRepository.create(doctorId, input);
}

module.exports = { createAppointment };