# Assignment 3 - Clinic Appointments

**Student:** Aiym Issabayeva  
**Group:** SE-2524  
**Student ID:** 253168  
**Variant:** 14 - Clinic Appointments

## Project Description

This project is a continuation of Assignment 2. It is a clinic appointment management system built with Node.js, Express, EJS and PostgreSQL.

The main improvements in Assignment 3 are PostgreSQL integration, REST API, database transactions, SQL reports and external API integration.

## Technologies

- Node.js
- Express.js
- EJS
- PostgreSQL
- pg
- dotenv
- Postman
- openFDA API

## Installation

1. Clone the repository.
2. Run `npm install`.
3. Create a PostgreSQL database named `clinic_appointments`.
4. Create a `.env` file using `.env.example` and enter your database credentials.
5. Run `npm run db:setup`.
6. Run `npm start`.

The application is available at http://localhost:3000.

## Database

The database contains three tables:

- doctors - stores doctor information.
- patients - stores patient information.
- appointments - connects doctors and patients.

One doctor can have many appointments, and one patient can have many appointments. Doctors and patients have a many-to-many relationship through the appointments table.

UUID is used for primary keys. Foreign keys, CHECK constraints, UNIQUE constraints and indexes are used to maintain data integrity.

ON DELETE RESTRICT prevents deleting doctors or patients who have related appointments.

The seed data contains 10 doctors, 5 patients and 8 appointments.

## ER Diagram

![ER Diagram](docs/erd.png)

## Database Connection

The project uses the pg library because it allows direct SQL queries and transaction management.

A single connection pool is used. Parameterized queries protect the application from SQL injection. The pool is closed when the server shuts down.

Database credentials are stored in the `.env` file.

## REST API

- GET /api/doctors – get all doctors with search, filtering, sorting and pagination.
- GET /api/doctors/:id - get a doctor with appointments.
- POST /api/doctors - create a doctor.
- PUT /api/doctors/:id - update a doctor.
- DELETE /api/doctors/:id - delete a doctor.
- GET /api/doctors/:id/appointments - get doctor appointments.
- POST /api/doctors/:id/appointments - book an appointment.
- GET /api/reports/doctor-statistics - get appointment statistics.
- GET /api/external/drugs?q=ibuprofen - search for medicine information.

Pagination uses the page and limit parameters. The maximum limit is 50.

The application handles validation errors, missing records, duplicate values and database constraint violations.

## Transaction

Appointment booking uses a database transaction.

The transaction inserts a new appointment and updates the patient's last_booked_at field.

BEGIN starts the transaction, COMMIT saves both changes, and ROLLBACK cancels the changes if an error occurs.

Rollback was tested by causing the second database operation to fail and checking that the appointment was not saved.

## SQL Report

The doctor statistics report uses LEFT JOIN, GROUP BY and COUNT to calculate the total number of appointments and their statuses.

Doctors without appointments are also included.

The main SQL query is:

```sql
SELECT d.id, d.full_name, d.specialty,
       COUNT(a.id) AS total_appointments,
       COUNT(a.id) FILTER (
           WHERE a.status = 'completed'
       ) AS completed,
       COUNT(a.id) FILTER (
           WHERE a.status = 'scheduled'
       ) AS scheduled,
       COUNT(a.id) FILTER (
           WHERE a.status = 'cancelled'
       ) AS cancelled
FROM doctors d
LEFT JOIN appointments a ON d.id = a.doctor_id
GROUP BY d.id, d.full_name, d.specialty;
```

The report also supports optional from and to date filters. The actual repository query applies these filters in the JOIN condition.

## External API

The project uses the openFDA Drug Label API to retrieve medicine information.

The external API is called from the server using fetch with a 5-second timeout.

The returned information includes the generic name, brand name, manufacturer, route, product type, matching labels, route count and source.

Route count is calculated on the server.

Successful responses are cached for 10 minutes using a Map.

Medicine information is available on the Prescription page and through API enrichment.

Example:

`GET /api/doctors/:id?include=external&q=ibuprofen`

The external API handles invalid input, missing medicine, external server errors and timeout errors.

The medicine information is for informational purposes only.

## Postman Testing

The postman folder contains the Postman Collection and Environment.

The collection includes 24 requests with automatic tests for CRUD operations, appointments, reports, external API and negative cases.

Import both JSON files into Postman and select the Clinic Local environment.

Run folders 01–05 in order using a seeded database. The appointment booking test creates a persistent test record.

Folder 06 requires separate server configurations:

- For 502, temporarily set OPENFDA_BASE_URL to http://127.0.0.1:1 and restart the server.
- For 504, use a local test server that responds after 10 seconds and restart the application with its URL.

Restore the original openFDA URL after testing.

All 24 requests were tested successfully using the appropriate server configurations.

## AI Usage

Information about AI assistance is provided in AI_USAGE.md.