const repository = require('../models/doctors.repository');
const { randomUUID } = require('node:crypto');

let writeQueue = Promise.resolve();

function enqueueWrite(operation) {
    const task = writeQueue.then(operation);
    writeQueue = task.catch(() => {});
    return task;
}

async function getAllDoctors() {
    return repository.findAll();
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