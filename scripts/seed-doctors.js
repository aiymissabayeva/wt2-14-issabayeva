const fs = require('node:fs/promises');
const path = require('node:path');
const { randomUUID } = require('node:crypto');

const doctors = [
    {
        fullName: 'Aiym Issabayeva',
        specialty: 'General Practice',
        experienceYears: 5,
        room: '101',
        workingDays: ['Monday', 'Wednesday', 'Friday'],
        slotMinutes: 20
    },
    {
        fullName: 'Aruzhan Sadykova',
        specialty: 'Cardiology',
        experienceYears: 12,
        room: '102',
        workingDays: ['Monday', 'Tuesday', 'Thursday'],
        slotMinutes: 30
    },
    {
        fullName: 'Daniyar Akhmetov',
        specialty: 'Neurology',
        experienceYears: 15,
        room: '103',
        workingDays: ['Tuesday', 'Wednesday', 'Friday'],
        slotMinutes: 40
    },
    {
        fullName: 'Aigerim Omarova',
        specialty: 'Pediatrics',
        experienceYears: 8,
        room: '104',
        workingDays: ['Monday', 'Thursday', 'Saturday'],
        slotMinutes: 25
    },
    {
        fullName: 'Miras Nurgaliyev',
        specialty: 'Dermatology',
        experienceYears: 7,
        room: '105',
        workingDays: ['Wednesday', 'Thursday', 'Friday'],
        slotMinutes: 20
    },
    {
        fullName: 'Dana Karimova',
        specialty: 'Dentistry',
        experienceYears: 10,
        room: '106',
        workingDays: ['Monday', 'Tuesday', 'Saturday'],
        slotMinutes: 45
    },
    {
        fullName: 'Alikhan Bekov',
        specialty: 'Ophthalmology',
        experienceYears: 18,
        room: '107',
        workingDays: ['Tuesday', 'Thursday', 'Friday'],
        slotMinutes: 30
    },
    {
        fullName: 'Madina Tulegenova',
        specialty: 'Endocrinology',
        experienceYears: 6,
        room: '108',
        workingDays: ['Monday', 'Wednesday', 'Saturday'],
        slotMinutes: 30
    }
];

async function seedDoctors() {
    const now = new Date().toISOString();

    const records = doctors.map(doctor => ({
        id: randomUUID(),
        ...doctor,
        createdAt: now,
        updatedAt: now
    }));

    const filePath = path.join(
        __dirname, '..', 'data', 'doctors.json'
    );

    await fs.writeFile(
        filePath,
        JSON.stringify(records, null, 2),
        { flag: 'wx' }
    );

    console.log(`${records.length} doctors created successfully`);
}

seedDoctors().catch(error => {
    console.error(error.message);
    process.exitCode = 1;
});