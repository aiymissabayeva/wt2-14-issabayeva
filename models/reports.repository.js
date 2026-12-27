const pool = require('../db/pool');

async function getDoctorStatistics(from = null, to = null) {
    const result = await pool.query(`
        SELECT
            d.id AS "doctorId",
            d.full_name AS "doctorName",
            d.specialty,
            COUNT(a.id)::integer AS "totalAppointments",
            COUNT(a.id) FILTER (
                WHERE a.status = 'completed'
            )::integer AS "completed",
            COUNT(a.id) FILTER (
                WHERE a.status = 'scheduled'
            )::integer AS "scheduled",
            COUNT(a.id) FILTER (
                WHERE a.status = 'cancelled'
            )::integer AS "cancelled"
        FROM doctors d
        LEFT JOIN appointments a
            ON d.id = a.doctor_id
            AND ($1::timestamptz IS NULL OR a.starts_at >= $1)
            AND ($2::timestamptz IS NULL OR a.starts_at < $2)
        GROUP BY d.id, d.full_name, d.specialty
        ORDER BY "totalAppointments" DESC, d.full_name ASC
    `, [from, to]);

    return result.rows;
}

module.exports = { getDoctorStatistics };