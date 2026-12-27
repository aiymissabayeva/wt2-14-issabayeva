const { SPECIALTIES } = require('../lib/doctor-constants');
const repository = require('../models/doctors.repository');

async function getAllDoctors(query = {}, paginated = false) {
    const {
        q = '',
        specialty = '',
        sort = 'fullName',
        order = 'asc',
        page = '1',
        limit = '10'
    } = query;

    const allowedSortFields = [
        'fullName',
        'experienceYears',
        'slotMinutes'
    ];

    if (
        typeof q !== 'string' ||
        typeof specialty !== 'string' ||
        !allowedSortFields.includes(sort) ||
        !['asc', 'desc'].includes(order) ||
        (specialty && !SPECIALTIES.includes(specialty))
    ) {
        const error = new Error('Invalid search, filter or sort parameters.');
        error.code = 'INVALID_QUERY';
        throw error;
    }

    const options = {
        q: q.trim(),
        specialty,
        sort,
        order
    };

    if (paginated) {
        const pageNumber = Number(page);
        const limitNumber = Number(limit);

        if (
            typeof page !== 'string' ||
            typeof limit !== 'string' ||
            !/^\d+$/.test(page) ||
            !/^\d+$/.test(limit) ||
            !Number.isSafeInteger(pageNumber) ||
            pageNumber < 1 ||
            !Number.isSafeInteger(limitNumber) ||
            limitNumber < 1 ||
            limitNumber > 50 ||
            !Number.isSafeInteger((pageNumber - 1) * limitNumber)
        ) {
            const error = new Error('Invalid page or limit.');
            error.code = 'INVALID_QUERY';
            throw error;
        }

        options.page = pageNumber;
        options.limit = limitNumber;
    }

    return repository.findAll(options);
}

async function getDoctorById(id) {
    return repository.findById(id);
}

async function createDoctor(input) {
    return repository.create(input);
}

async function updateDoctor(id, input) {
    return repository.update(id, input);
}

async function deleteDoctor(id) {
    return repository.remove(id);
}

async function getDoctorWithAppointments(id) {
    return repository.findByIdWithAppointments(id);
}

async function getDoctorAppointments(id) {
    const doctor = await repository.findByIdWithAppointments(id);

    if (!doctor) {
        const error = new Error('Doctor not found.');
        error.status = 404;
        throw error;
    }

    return doctor.appointments;
}

module.exports = {
    getAllDoctors,
    getDoctorById,
    getDoctorWithAppointments,
    getDoctorAppointments,
    createDoctor,
    updateDoctor,
    deleteDoctor
};