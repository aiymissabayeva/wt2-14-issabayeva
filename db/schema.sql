CREATE TABLE IF NOT EXISTS doctors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(100) NOT NULL
        CHECK (char_length(trim(full_name)) >= 2),
    specialty VARCHAR(50) NOT NULL
        CHECK (specialty IN (
            'Cardiology', 'Neurology', 'Pediatrics',
            'Dermatology', 'Dentistry', 'General Practice',
            'Ophthalmology', 'Endocrinology'
        )),
    experience_years INTEGER NOT NULL
        CHECK (experience_years BETWEEN 0 AND 60),
    room VARCHAR(20) NOT NULL UNIQUE
        CHECK (char_length(trim(room)) >= 1),
    working_days TEXT[] NOT NULL
        CHECK (
            cardinality(working_days) > 0
            AND working_days <@ ARRAY[
                'Monday', 'Tuesday', 'Wednesday',
                'Thursday', 'Friday', 'Saturday', 'Sunday'
            ]::TEXT[]
        ),
    slot_minutes INTEGER NOT NULL
        CHECK (slot_minutes BETWEEN 10 AND 60),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS patients (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(100) NOT NULL
        CHECK (char_length(trim(full_name)) >= 2),
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(20) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    last_booked_at TIMESTAMPTZ
);

ALTER TABLE patients
ADD COLUMN IF NOT EXISTS last_booked_at TIMESTAMPTZ;

CREATE TABLE IF NOT EXISTS appointments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    doctor_id UUID NOT NULL
        REFERENCES doctors(id) ON DELETE RESTRICT,
    patient_id UUID NOT NULL
        REFERENCES patients(id) ON DELETE RESTRICT,
    starts_at TIMESTAMPTZ NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'scheduled'
        CHECK (status IN (
            'scheduled', 'completed', 'cancelled'
        )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (doctor_id, starts_at)
);

CREATE INDEX IF NOT EXISTS idx_doctors_full_name
    ON doctors(full_name);

CREATE INDEX IF NOT EXISTS idx_appointments_doctor_id
    ON appointments(doctor_id);

CREATE INDEX IF NOT EXISTS idx_appointments_patient_id
    ON appointments(patient_id);

CREATE UNIQUE INDEX IF NOT EXISTS idx_doctors_room_normalized
    ON doctors(lower(trim(room)));