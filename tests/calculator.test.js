const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateBMI } = require('../lib/calculator');

test('Normal BMI for 70 kg and 175 cm', () => {
    const result = calculateBMI({
        weight: 70,
        height: 175,
        age: 20
    });
    assert.equal(result.bmi, 22.9);
    assert.equal(result.category, 'normal');
    assert.equal(result.healthyWeightKg.min, 56.7);
    assert.equal(result.healthyWeightKg.max, 76.3);
});

test('Normal BMI for 60 kg and 160 cm', () => {
    const result = calculateBMI({
        weight: 60,
        height: 160,
        age: 25
    });

    assert.equal(result.bmi, 23.4);
    assert.equal(result.category, 'normal');
});

test('Underweight BMI', () => {
    const result = calculateBMI({
        weight: 50,
        height: 180,
        age: 20
    });

    assert.equal(result.bmi, 15.4);
    assert.equal(result.category, 'underweight');
});

test('BMI boundary at 18.5', () => {
    const result = calculateBMI({
        weight: 74,
        height: 200,
        age: 20
    });

    assert.equal(result.bmi, 18.5);
    assert.equal(result.category, 'normal');
});

test('BMI boundary at 25', () => {
    const result = calculateBMI({
        weight: 100,
        height: 200,
        age: 20
    });

    assert.equal(result.bmi, 25);
    assert.equal(result.category, 'overweight');
});

test('BMI boundary at 30', () => {
    const result = calculateBMI({
        weight: 120,
        height: 200,
        age: 20
    });

    assert.equal(result.bmi, 30);
    assert.equal(result.category, 'obese');
});

test('BMI for a person under 18', () => {
    const result = calculateBMI({
        weight: 70,
        height: 175,
        age: 16
    });

    assert.equal(result.bmi, 22.9);
    assert.equal(result.category, null);
    assert.equal(result.healthyWeightKg, null);
    assert.equal(result.message,
        'Adult BMI categories do not apply to people under 18.');
});