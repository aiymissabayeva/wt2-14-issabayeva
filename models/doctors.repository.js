const fs = require('node:fs/promises');
const path = require('node:path');

const FILE_PATH = path.join(
    __dirname, '..', 'data', 'doctors.json'
);

async function findAll() {
    const data = await fs.readFile(FILE_PATH, 'utf8');
    return JSON.parse(data);
}

async function findById(id) {
    const doctors = await findAll();

    return doctors.find(doctor => doctor.id === id) || null;
}

async function saveAll(doctors) {
    await fs.writeFile(
        FILE_PATH,
        JSON.stringify(doctors, null, 2),
        'utf8'
    );
}

module.exports = {
    findAll,
    findById,
    saveAll
};