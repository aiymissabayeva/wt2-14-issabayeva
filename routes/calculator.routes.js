const express = require('express');
const controller = require('../controllers/calculator.controller');

const router = express.Router();

router.get('/', (req, res) => {
    if (Object.keys(req.query).length === 0) {
        return controller.showCalculator(req, res);
    }

    return controller.calculate(req, res);
});

router.post('/', controller.calculate);

module.exports = router;