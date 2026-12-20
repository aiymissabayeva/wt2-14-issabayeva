const express = require('express');

const router = express.Router();

router.get('/', (req, res) => {
    res.send('Clinic Appointments');
});

module.exports = router;