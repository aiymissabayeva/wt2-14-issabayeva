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
    order = 'asc',
    page,
    limit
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

    const where = `
        WHERE (
            strpos(lower(full_name), lower($1)) > 0
            OR strpos(lower(specialty), lower($1)) > 0
            OR strpos(lower(room), lower($1)) > 0
        )
        AND ($2 = '' OR specialty = $2)
    `;

    const values = [q, specialty];

    let sql = `
        SELECT ${COLUMNS}
        FROM doctors
        ${where}
        ORDER BY ${sortColumn} ${sortOrder}, id ASC
    `;

    if (page !== undefined && limit !== undefined) {
        const offset = (page - 1) * limit;

        sql += ' LIMIT $3 OFFSET $4';
        values.push(limit, offset);

        const result = await pool.query(sql, values);

        const countResult = await pool.query(`
            SELECT COUNT(*) AS total
            FROM doctors
            ${where}
        `, [q, specialty]);

        return {
            data: result.rows,
            meta: {
                page,
                limit,
                total: Number(countResult.rows[0].total)
            }
        };
    }

    const result = await pool.query(sql, values);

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

async function findByIdWithAppointments(id) {
    const result = await pool.query(`
        SELECT
            d.id,
            d.full_name AS "fullName",
            d.specialty,
            d.experience_years AS "experienceYears",
            d.room,
            d.working_days AS "workingDays",
            d.slot_minutes AS "slotMinutes",
            d.created_at AS "createdAt",
            d.updated_at AS "updatedAt",
            COALESCE(
                json_agg(
                    json_build_object(
                        'id', a.id,
                        'patientId', p.id,
                        'patientName', p.full_name,
                        'startsAt', a.starts_at,
                        'status', a.status
                    ) ORDER BY a.starts_at
                ) FILTER (WHERE a.id IS NOT NULL),
                '[]'::json
            ) AS appointments
        FROM doctors d
        LEFT JOIN appointments a ON d.id = a.doctor_id
        LEFT JOIN patients p ON a.patient_id = p.id
        WHERE d.id = $1
        GROUP BY d.id
    `, [id]);

    return result.rows[0] || null;
}

module.exports = {
    findAll,
    findById,
    findByIdWithAppointments,
    create,
    update,
    remove
};