const { calculateBMI } = require('../lib/calculator');
const { validateInput } = require('../lib/validate');

function showCalculator(req, res) {
    res.render('calculator', {
        values: {},
        errors: {},
        result: null
    });
}

function calculate(req, res) {
    const isApi = req.baseUrl === '/api';
    const input = req.method === 'GET' ? req.query : req.body;

    const { ok, values, errors } = validateInput(input);

    if (!ok) {
        if (isApi) {
            return res.status(400).json({
                error: 'ValidationError',
                details: errors
            });
        }

        return res.status(400).render('calculator', {
            values: input,
            errors,
            result: null
        });
    }

    const result = calculateBMI(values);

    if (isApi) {
        return res.json({
            input: values,
            result
        });
    }

    res.render('calculator', {
        values,
        errors: {},
        result
    });
}

module.exports = {
    showCalculator,
    calculate
};