module.exports = {
    patientId: {
        type: 'string',
        required: true,
        min: 36,
        max: 36
    },
    startsAt: {
        type: 'date',
        required: true
    },
    status: {
        type: 'enum',
        required: true,
        values: ['scheduled', 'completed', 'cancelled']
    }
};