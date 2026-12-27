const repository = require('../models/reports.repository');

async function getDoctorStatistics(query = {}) {
    const { from, to } = query;

    for (const date of [from, to]) {
        if (date !== undefined &&
            (typeof date !== 'string' ||
             Number.isNaN(Date.parse(date)))) {
            const error = new Error('Invalid date.');
            error.status = 400;
            throw error;
        }
    }

    if (from && to && Date.parse(from) >= Date.parse(to)) {
        const error = new Error('From must be earlier than to.');
        error.status = 400;
        throw error;
    }

    return repository.getDoctorStatistics(
        from === undefined ? null : new Date(from).toISOString(),
        to === undefined ? null : new Date(to).toISOString()
    );
}

module.exports = { getDoctorStatistics };