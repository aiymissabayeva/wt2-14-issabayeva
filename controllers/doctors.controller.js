const doctorsService = require('../services/doctors.service');

async function listDoctors(req, res) {
    const doctors = await doctorsService.getAllDoctors();

    res.render('doctors/list', { doctors });
}

function showDoctor(req, res) {
    res.render('doctors/show', {
        doctor: req.item
    });
}

module.exports = {
    listDoctors,
    showDoctor
};