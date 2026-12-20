const express = require('express');
const path = require('path')
const pagesRouter = require('./routes/pages.routes');
const doctorsRouter = require('./routes/doctors.routes');
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({extended: false}));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'),{
    index: false
}));

app.use('/', pagesRouter);
app.use('/doctors', doctorsRouter);

module.exports = app;