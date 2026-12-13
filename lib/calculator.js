function calculateBMI(input){
    const weight = input.weight;
    const height = input.height / 100;
    const bmi = weight / (height ** 2)
    if(input.age < 18){
        return {
            bmi: Number(bmi.toFixed(1)),
            category: null,
            healthyWeightKg: null,
            message: 'Adult BMI categories do not apply to people under 18.'
        };
    }
    
    let category;
    if (bmi < 18.5){
        category = 'underweight'
    } else if (bmi < 25){
        category = 'normal'
    } else if (bmi < 30){
        category = 'overweight'
    } else {
        category = 'obese'
    }

    const minWeight = 18.5 * (height ** 2)
    const maxWeight = 24.9 * (height ** 2)
    return {
        bmi: Number(bmi.toFixed(1)), 
        category: category, 
        healthyWeightKg: {
            min: Number(minWeight.toFixed(1)),
            max: Number(maxWeight.toFixed(1))
        }
    };
}

module.exports = { calculateBMI};