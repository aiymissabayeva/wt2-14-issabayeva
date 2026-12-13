function validateInput(input) {
    const errors = {};
    const values = {};
    if (input.weight == null || String(input.weight).trim() === '') {
        errors.weight = 'Weight is required';
    } else {
        const weight = Number(input.weight);

        if (!Number.isFinite(weight) || weight < 1 || weight > 500) {
            errors.weight = 'Weight must be between 1 and 500 kg';
        } else {
            values.weight = weight;
        }
    }
    if (input.height == null || String(input.height).trim() === '') {
        errors.height = 'Height is required';
    } else {
        const height = Number(input.height);
        
        if (!Number.isFinite(height) || height < 50 || height > 250) {
            errors.height = 'Height must be between 50 and 250 cm';
        } else {
            values.height = height;
        }
    }
    if (input.age == null || String(input.age).trim() === '') {
        errors.age = 'Age is required';
    } else {
        const age = Number(input.age);
        if (!Number.isInteger(age) || age < 1 || age > 120) {
            errors.age = 'Age must be an integer between 1 and 120';
        } else {
            values.age = age;
        }
    }

    return {
        ok: Object.keys(errors).length === 0,
        values: values,
        errors: errors
    };
}

module.exports = { validateInput };