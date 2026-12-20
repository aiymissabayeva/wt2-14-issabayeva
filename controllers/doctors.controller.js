const doctorsService = require('../services/doctors.service');

async function listDoctors(req, res) {
    const doctors = await doctorsService.getAllDoctors();

    res.render('doctors/list', { doctors });
}

module.exports = {
    listDoctors
};