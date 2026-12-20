const { SPECIALTIES } = require('../lib/doctor-constants');

const repository = require('../models/doctors.repository');
const { randomUUID } = require('node:crypto');

let writeQueue = Promise.resolve();

function enqueueWrite(operation) {
    const task = writeQueue.then(operation);
    writeQueue = task.catch(() => {});
    return task;
}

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

    let doctors = await repository.findAll();

    if (q.trim()) {
        const search = q.trim().toLowerCase();

        doctors = doctors.filter(doctor =>
            doctor.fullName.toLowerCase().includes(search) ||
            doctor.specialty.toLowerCase().includes(search) ||
            doctor.room.toLowerCase().includes(search)
        );
    }

    if (specialty) {
        doctors = doctors.filter(doctor =>
            doctor.specialty === specialty
        );
    }

    doctors.sort((a, b) => {
        const comparison = sort === 'fullName'
            ? a[sort].localeCompare(b[sort])
            : a[sort] - b[sort];

        return order === 'asc' ? comparison : -comparison;
    });

    return doctors;
}

async function getDoctorById(id) {
    return repository.findById(id);
}

function checkUniqueRoom(doctors, room, excludedId = null) {
    const existingDoctor = doctors.find(doctor =>
        doctor.room.trim().toLowerCase() === room.trim().toLowerCase() &&
        doctor.id !== excludedId
    );

    if (existingDoctor) {
        const error = new Error('This room is already assigned to another doctor.');
        error.code = 'ROOM_CONFLICT';
        throw error;
    }
}

async function createDoctor(input) {
    return enqueueWrite(async () => {
        const doctors = await repository.findAll();

        checkUniqueRoom(doctors, input.room);

        const now = new Date().toISOString();

        const doctor = {
            ...input,
            id: randomUUID(),
            createdAt: now,
            updatedAt: now
        };

        doctors.push(doctor);

        await repository.saveAll(doctors);

        return doctor;
    });
}
async function updateDoctor(id, input) {
    return enqueueWrite(async () => {
        const doctors = await repository.findAll();

        const index = doctors.findIndex(doctor => doctor.id === id);

        if (index === -1) {
            return null;
        }

        checkUniqueRoom(doctors, input.room, id);

        const updatedDoctor = {
            ...doctors[index],
            ...input,
            id: doctors[index].id,
            createdAt: doctors[index].createdAt,
            updatedAt: new Date().toISOString()
        };

        doctors[index] = updatedDoctor;

        await repository.saveAll(doctors);

        return updatedDoctor;
    });
}

async function deleteDoctor(id) {
    return enqueueWrite(async () => {
        const doctors = await repository.findAll();

        const index = doctors.findIndex(doctor => doctor.id === id);

        if (index === -1) {
            return null;
        }

        const deletedDoctor = doctors[index];

        doctors.splice(index, 1);

        await repository.saveAll(doctors);

        return deletedDoctor;
    });
}

module.exports = {
    getAllDoctors,
    getDoctorById,
    createDoctor,
    updateDoctor,
    deleteDoctor
};