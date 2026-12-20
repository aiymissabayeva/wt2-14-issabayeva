function errorHandler(err, req, res, next) {
    if (res.headersSent) {
        return next(err);
    }

    let status = err.status || 500;
    let details = err.details;

    if (err.code === 'INVALID_QUERY') {
        status = 400;
    }

    if (err.code === 'ROOM_CONFLICT') {
        status = 409;
        details = { room: err.message };
    }

    if (status >= 500) {
        console.error(err.stack);
    }

    const message = status >= 500
        ? 'Internal server error.'
        : err.message;

    const errorNames = {
        400: 'ValidationError',
        404: 'NotFound',
        409: 'Conflict',
        413: 'PayloadTooLarge',
        500: 'InternalServerError'
    };

    if (req.originalUrl.split('?')[0].startsWith('/api/')) {
        return res.status(status).json({
            error: errorNames[status] || 'Error',
            message,
            ...(details ? { details } : {})
        });
    }

    if ((status === 400 || status === 409) &&
        res.locals.renderInvalidForm && details) {
        return res.locals.renderInvalidForm(status, details);
    }

    res.status(status).render('error', {
        status,
        message
    });
}

module.exports = errorHandler;