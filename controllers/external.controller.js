const openfdaClient = require('../services/openfda.client');

async function getDrugInfo(req, res) {
    const data = await openfdaClient.getDrugInfo(req.query.q);

    res.status(200).json(data);
}

module.exports = { getDrugInfo };