function errorHandler(err, req, res, next) {
    if (res.headersSent) return next(err);

    let status = err.status || 500;
    let details = err.details;
    let message = err.message;

    switch (err.code) {
        case 'INVALID_QUERY':
            status = 400;
            break;

        case 'ROOM_CONFLICT':
        case '23505':
            status = 409;
            message = 'This value already exists.';

            if (err.code === 'ROOM_CONFLICT' ||
                err.constraint === 'doctors_room_key' ||
                err.constraint === 'idx_doctors_room_normalized') {
                message = 'This room is already assigned to another doctor.';
                details = { room: message };
            }
            break;

        case '23001':
        case '23503':
            if (req.method === 'DELETE' ||
                req.path.endsWith('/delete')) {
                status = 409;
                message = 'Cannot delete a record with related records.';
            } else {
                status = 400;
                message = 'Referenced record does not exist.';
            }
            break;

        case '23514':
            status = 400;
            message = 'Data violates a database constraint.';
            break;

        case '22P02':
            status = 400;
            message = 'Invalid data format.';
            break;
    }

    if (err.code || status >= 500) {
        console.error(err);
    }

    if (status >= 500 && status !== 502 && status !== 504) {
    message = 'Internal server error.';
}

    const errorNames = {
        400: 'ValidationError',
        404: 'NotFound',
        409: 'Conflict',
        413: 'PayloadTooLarge',
        500: 'InternalServerError',
        502: 'BadGateway',
        504: 'GatewayTimeout'
    };

    if (req.originalUrl.split('?')[0].startsWith('/api/')) {
        return res.status(status).json({
            error: errorNames[status] || 'Error',
            message,
            ...(details ? { details } : {})
        });
    }

    if (
        (status === 400 || status === 409) &&
        res.locals.renderInvalidForm &&
        details
    ) {
        return res.locals.renderInvalidForm(status, details);
    }

    res.status(status).render('error', {
        status,
        message
    });
}

module.exports = errorHandler;