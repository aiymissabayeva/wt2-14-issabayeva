const appointmentsService = require('../services/appointments.service');

async function createAppointmentApi(req, res) {
    const appointment = await appointmentsService.createAppointment(
        req.params.id,
        req.validatedBody
    );

    res.status(201).json(appointment);
}

module.exports = { createAppointmentApi };