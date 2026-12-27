const openfdaClient = require('../services/openfda.client');

async function showPrescription(req, res) {
    const q = req.query.q || '';

    let drug = null;
    let error = null;

    if (req.query.q !== undefined) {
        try {
            drug = await openfdaClient.getDrugInfo(q);
        } catch (err) {
            error = err.message;
            res.status(err.status || 500);
        }
    }
    
    res.render('prescription', {
        title: 'Prescription',
        q: typeof q === 'string' ? q : '',
        drug,
        error
    });
}

module.exports = { showPrescription };