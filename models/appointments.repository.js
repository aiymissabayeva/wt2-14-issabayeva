const pool = require('../db/pool');

async function create(doctorId, input) {
    const client = await pool.connect();

    try {
        await client.query('BEGIN');

        const result = await client.query(`
            INSERT INTO appointments (
                doctor_id,
                patient_id,
                starts_at,
                status
            )
            VALUES ($1, $2, $3, $4)
            RETURNING
                id,
                doctor_id AS "doctorId",
                patient_id AS "patientId",
                starts_at AS "startsAt",
                status,
                created_at AS "createdAt"
        `, [
            doctorId,
            input.patientId,
            input.startsAt,
            input.status
        ]);

        await client.query(`
            UPDATE patients
            SET last_booked_at = now()
            WHERE id = $1
        `, [input.patientId]);

        await client.query('COMMIT');

        return result.rows[0];

    } catch (error) {
        await client.query('ROLLBACK');
        throw error;

    } finally {
        client.release();
    }
}

module.exports = { create };