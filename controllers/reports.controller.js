const reportsService = require('../services/reports.service');

async function doctorStatistics(req, res) {
    const report = await reportsService.getDoctorStatistics(
        req.query
    );

    res.status(200).json(report);
}

module.exports = { doctorStatistics };