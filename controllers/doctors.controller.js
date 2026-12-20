const doctorsService = require('../services/doctors.service');
const { SPECIALTIES, WEEKDAYS } = require('../lib/doctor-constants');

async function listDoctors(req, res) {
    const doctors = await doctorsService.getAllDoctors(req.query);

    if (req.baseUrl === '/api') {
        return res.json(doctors);
    }

    res.render('doctors/list', {
        doctors,
        msg: req.query.msg,
        query: req.query,
        specialties: SPECIALTIES
    });
}

function showDoctor(req, res) {
    if (req.baseUrl === '/api') {
        return res.json(req.item);
    }

    res.render('doctors/show', {
        doctor: req.item,
        msg: req.query.msg
    });
}

function renderForm(res, doctor, errors = {}, status = 200) {
    res.status(status).render('doctors/form', {
        doctor,
        errors,
        specialties: SPECIALTIES,
        weekdays: WEEKDAYS
    });
}

function newDoctorForm(req, res) {
    renderForm(res, {});
}

function editDoctorForm(req, res) {
    renderForm(res, req.item);
}

function prepareForm(req, res, next) {
    res.locals.renderInvalidForm = (status, errors) => {
        const doctor = {
            ...req.body,
            id: req.params.id
        };

        renderForm(res, doctor, errors, status);
    };

    next();
}

async function createDoctor(req, res) {
    const doctor = await doctorsService.createDoctor(
        req.validatedBody
    );

    res.redirect(303, `/doctors/${doctor.id}?msg=created`);
}

async function updateDoctor(req, res) {
    const doctor = await doctorsService.updateDoctor(
        req.params.id,
        req.validatedBody
    );

    if (!doctor) {
        const error = new Error('Doctor not found.');
        error.status = 404;
        throw error;
    }

    res.redirect(303, `/doctors/${doctor.id}?msg=updated`);
}

async function deleteDoctor(req, res) {
    const doctor = await doctorsService.deleteDoctor(req.params.id);

    if (!doctor) {
        const error = new Error('Doctor not found.');
        error.status = 404;
        throw error;
    }

    res.redirect(303, '/doctors?msg=deleted');
}

module.exports = {
    listDoctors,
    showDoctor,
    newDoctorForm,
    editDoctorForm,
    prepareForm,
    createDoctor,
    updateDoctor,
    deleteDoctor
};