const pool = require('../db/pool');

const COLUMNS = `
    id,
    full_name AS "fullName",
    specialty,
    experience_years AS "experienceYears",
    room,
    working_days AS "workingDays",
    slot_minutes AS "slotMinutes",
    created_at AS "createdAt",
    updated_at AS "updatedAt"
`;

async function findAll({
    q = '',
    specialty = '',
    sort = 'fullName',
    order = 'asc'
} = {}) {

    const sortColumns = {
        fullName: 'full_name',
        experienceYears: 'experience_years',
        slotMinutes: 'slot_minutes'
    };

    const sortColumn = Object.hasOwn(sortColumns, sort)
        ? sortColumns[sort]
        : 'full_name';

    const sortOrder = order === 'desc' ? 'DESC' : 'ASC';

    const result = await pool.query(`
        SELECT ${COLUMNS}
        FROM doctors
        WHERE (
            strpos(lower(full_name), lower($1)) > 0
            OR strpos(lower(specialty), lower($1)) > 0
            OR strpos(lower(room), lower($1)) > 0
        )
        AND ($2 = '' OR specialty = $2)
        ORDER BY ${sortColumn} ${sortOrder}, id ASC
    `, [q, specialty]);

    return result.rows;
}

async function findById(id) {
    const result = await pool.query(`
        SELECT ${COLUMNS}
        FROM doctors
        WHERE id = $1
    `, [id]);

    return result.rows[0] || null;
}

async function create(input) {
    const result = await pool.query(`
        INSERT INTO doctors (
            full_name,
            specialty,
            experience_years,
            room,
            working_days,
            slot_minutes
        )
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING ${COLUMNS}
    `, [
        input.fullName,
        input.specialty,
        input.experienceYears,
        input.room,
        input.workingDays,
        input.slotMinutes
    ]);

    return result.rows[0];
}

async function update(id, input) {
    const result = await pool.query(`
        UPDATE doctors
        SET full_name = $1,
            specialty = $2,
            experience_years = $3,
            room = $4,
            working_days = $5,
            slot_minutes = $6,
            updated_at = now()
        WHERE id = $7
        RETURNING ${COLUMNS}
    `, [
        input.fullName,
        input.specialty,
        input.experienceYears,
        input.room,
        input.workingDays,
        input.slotMinutes,
        id
    ]);

    return result.rows[0] || null;
}

async function remove(id) {
    const result = await pool.query(`
        DELETE FROM doctors
        WHERE id = $1
        RETURNING ${COLUMNS}
    `, [id]);

    return result.rows[0] || null;
}

module.exports = {
    findAll,
    findById,
    create,
    update,
    remove
};