const { SPECIALTIES } = require('../lib/doctor-constants');
const repository = require('../models/doctors.repository');

async function getAllDoctors(query = {}) {
    const {
        q = '',
        specialty = '',
        sort = 'fullName',
        order = 'asc'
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

    return repository.findAll({
        q: q.trim(),
        specialty,
        sort,
        order
    });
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

module.exports = {
    getAllDoctors,
    getDoctorById,
    createDoctor,
    updateDoctor,
    deleteDoctor
};