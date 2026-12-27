const express = require('express');
const path = require('path');

const pagesRouter = require('./routes/pages.routes');
const doctorsRouter = require('./routes/doctors.routes');
const apiRouter = require('./routes/api.routes');
const calculatorRouter = require('./routes/calculator.routes');
const prescriptionRoutes = require('./routes/prescription.routes');

const logger = require('./middlewares/logger');
const notFound = require('./middlewares/not-found');
const errorHandler = require('./middlewares/error-handler');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public'), {
    index: false
}));

app.use(logger);

app.use('/', pagesRouter);
app.use('/doctors', doctorsRouter);
app.use('/calculator', calculatorRouter);
app.use('/api', apiRouter);
app.use('/prescription', prescriptionRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;