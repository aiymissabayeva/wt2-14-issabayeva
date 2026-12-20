const { SPECIALTIES, WEEKDAYS } = require('../lib/doctor-constants');

module.exports = {
    fullName: {
        type: 'string',
        required: true,
        min: 2,
        max: 100
    },
    specialty: {
        type: 'enum',
        required: true,
        values: SPECIALTIES
    },
    experienceYears: {
        type: 'integer',
        required: true,
        min: 0,
        max: 60
    },
    room: {
        type: 'string',
        required: true,
        min: 1,
        max: 20
    },
    workingDays: {
        type: 'array',
        required: true,
        values: WEEKDAYS
    },
    slotMinutes: {
        type: 'integer',
        required: true,
        min: 10,
        max: 60
    }
};