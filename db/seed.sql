BEGIN;

INSERT INTO doctors (
    full_name, specialty, experience_years,
    room, working_days, slot_minutes
)
VALUES
('Aiym Issabayeva', 'General Practice', 5,
 '101', ARRAY['Monday', 'Wednesday', 'Friday'], 20),

('Aruzhan Sadykova', 'Cardiology', 12,
 '102', ARRAY['Monday', 'Tuesday', 'Thursday'], 30),

('Daniyar Akhmetov', 'Neurology', 15,
 '103', ARRAY['Tuesday', 'Wednesday', 'Friday'], 40),

('Aigerim Omarova', 'Pediatrics', 8,
 '104', ARRAY['Monday', 'Thursday', 'Saturday'], 25),

('Miras Nurgaliyev', 'Dermatology', 7,
 '105', ARRAY['Wednesday', 'Thursday', 'Friday'], 20),

('Dana Karimova', 'Dentistry', 10,
 '106', ARRAY['Monday', 'Tuesday', 'Saturday'], 45),

('Alikhan Bekov', 'Ophthalmology', 18,
 '107', ARRAY['Tuesday', 'Thursday', 'Friday'], 30),

('Madina Tulegenova', 'Endocrinology', 6,
 '108', ARRAY['Monday', 'Wednesday', 'Saturday'], 30),

('Asel Saparova', 'Cardiology', 9,
 '109', ARRAY['Monday', 'Wednesday', 'Friday'], 30),

('Timur Abayev', 'General Practice', 11,
 '110', ARRAY['Tuesday', 'Thursday', 'Saturday'], 20)

ON CONFLICT (room) DO NOTHING;


INSERT INTO patients (full_name, email, phone)
VALUES
('Anna Smith', 'anna@example.com', '+77010000001'),
('Emma Wilson', 'emma@example.com', '+77010000002'),
('David Brown', 'david@example.com', '+77010000003'),
('Amina Aliyeva', 'amina@example.com', '+77010000004'),
('Arman Kairatov', 'arman@example.com', '+77010000005')

ON CONFLICT (email) DO NOTHING;


INSERT INTO appointments (
    doctor_id, patient_id, starts_at, status
)
SELECT d.id, p.id, v.starts_at::timestamptz, v.status
FROM (
    VALUES
    ('101', 'anna@example.com', '2026-12-21 09:00:00+05', 'completed'),
    ('101', 'emma@example.com', '2026-12-21 09:20:00+05', 'completed'),
    ('102', 'david@example.com', '2026-12-22 10:00:00+05', 'completed'),
    ('103', 'amina@example.com', '2026-12-23 11:00:00+05', 'cancelled'),
    ('104', 'arman@example.com', '2026-12-28 09:00:00+05', 'scheduled'),
    ('105', 'anna@example.com', '2026-12-30 10:00:00+05', 'scheduled'),
    ('106', 'emma@example.com', '2026-12-28 11:00:00+05', 'scheduled'),
    ('101', 'david@example.com', '2026-12-30 09:00:00+05', 'scheduled')
) AS v(room, email, starts_at, status)
JOIN doctors d ON d.room = v.room
JOIN patients p ON p.email = v.email

ON CONFLICT (doctor_id, starts_at) DO NOTHING;

COMMIT;