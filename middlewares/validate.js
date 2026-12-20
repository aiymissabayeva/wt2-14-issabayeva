function validate(schema) {
    return (req, res, next) => {
        const errors = {};
        const values = {};

        for (const [field, rules] of Object.entries(schema)) {
            let value = req.body?.[field];

            if (typeof value === 'string') {
                value = value.trim();
            }

            if (rules.type === 'array') {
                value = value === undefined
                    ? []
                    : Array.isArray(value) ? value : [value];
            }

            const isEmpty =
                value === undefined ||
                value === null ||
                value === '' ||
                (Array.isArray(value) && value.length === 0);

            if (isEmpty) {
                if (rules.required) {
                    errors[field] = 'This field is required.';
                }
                continue;
            }

            switch (rules.type) {
                case 'string':
                    if (typeof value !== 'string') {
                        errors[field] = 'Must be a string.';
                    } else if (value.length < rules.min ||
                               value.length > rules.max) {
                        errors[field] =
                            `Length must be between ${rules.min} and ${rules.max}.`;
                    }
                    break;

                case 'number':
                case 'integer':
                    if (typeof value !== 'string' &&
                        typeof value !== 'number') {
                        errors[field] = 'Must be a number.';
                        break;
                    }

                    value = Number(value);

                    if (!Number.isFinite(value)) {
                        errors[field] = 'Must be a number.';
                    } else if (rules.type === 'integer' &&
                               !Number.isInteger(value)) {
                        errors[field] = 'Must be an integer.';
                    } else if (value < rules.min || value > rules.max) {
                        errors[field] =
                            `Must be between ${rules.min} and ${rules.max}.`;
                    }
                    break;

                case 'enum':
                    if (!rules.values.includes(value)) {
                        errors[field] = 'Invalid option.';
                    }
                    break;

                case 'array':
                    if (!value.every(item => rules.values.includes(item))) {
                        errors[field] = 'Invalid options.';
                    } else {
                        value = [...new Set(value)];
                    }
                    break;

                case 'date':
                    if (typeof value !== 'string' ||
                        Number.isNaN(Date.parse(value))) {
                        errors[field] = 'Invalid date.';
                    }
                    break;
            }

            values[field] = value;
        }

        if (Object.keys(errors).length > 0) {
            const error = new Error('Validation failed.');
            error.status = 400;
            error.details = errors;
            return next(error);
        }

        req.validatedBody = values;
        next();
    };
}

module.exports = validate;