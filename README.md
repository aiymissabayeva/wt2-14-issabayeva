
# Clinic Appointments — Assignment 2

**Student:** Aiym Issabayeva  
**Student ID:** 253168  
**Variant:** 14 - Clinic Appointments

## Description

A web application for managing doctor profiles, built with Express 5 and EJS.

The application supports creating, viewing, updating and deleting doctors, searching, filtering and sorting records, and accessing data through a JSON API.

The BMI calculator from Assignment 1 is also integrated into the application.

## Technologies

- Node.js 24
- Express 5
- EJS
- HTML and CSS
- JSON file storage
- Git and GitHub

## How to Run

Requirements: Node.js 24 and npm.

```bash
npm install
npm start
```

Open http://localhost:3000 in your browser.

The default port is 3000. It can be changed using the PORT environment variable.

For development mode:

```bash
npm run dev
```

## Project Structure

```text
wt2-14-issabayeva/
├── app.js
├── server.js
├── routes/
├── controllers/
├── services/
├── models/
├── middlewares/
├── views/
│   ├── partials/
│   └── doctors/
├── public/
├── lib/
├── data/
├── scripts/
├── screenshots/
└── package.json
```

## Architecture

The application follows the MVC architecture with an additional service layer.

- Routes define endpoints and connect middleware with controllers.
- Controllers handle requests and responses.
- Services contain business logic.
- Models manage access to JSON data.
- Views generate HTML pages using EJS.
- Middleware handles logging, validation, resource loading and errors.

The Express application is configured in `app.js`, while `server.js` starts the HTTP server.

## Doctor Resource

| Field | Type | Validation |
|---|---|---|
| id | UUID | Automatically generated |
| fullName | String | 2–100 characters |
| specialty | Enum | Allowed medical specialties |
| experienceYears | Integer | 0–60 |
| room | String | 1–20 characters |
| workingDays | Array | Allowed weekdays |
| slotMinutes | Integer | 10–60 |
| createdAt | ISO date string | Automatically generated |
| updatedAt | ISO date string | Updated automatically |

The application contains eight initial doctor records stored in `data/doctors.json`.

## Web Endpoints

| Method | Path | Description | Status |
|---|---|---|---|
| GET | / | Home page | 200 |
| GET | /doctors | Doctor list | 200, 400 |
| GET | /doctors/new | Create doctor form | 200 |
| POST | /doctors | Create doctor | 303, 400, 409 |
| GET | /doctors/:id | Doctor details | 200, 404 |
| GET | /doctors/:id/edit | Edit doctor form | 200, 404 |
| POST | /doctors/:id | Update doctor | 303, 400, 404, 409 |
| POST | /doctors/:id/delete | Delete doctor | 303, 404 |
| GET | /calculator | BMI calculator form | 200 |
| GET | /calculator | BMI calculator form and calculation | 200, 400 |
| GET | /about | Student and project information | 200 |

## JSON API

| Method | Path | Description | Status |
|---|---|---|---|
| GET | /api/doctors | Get doctors | 200, 400 |
| GET | /api/doctors/:id | Get a doctor by ID | 200, 404 |
| GET | /api/calculate | Calculate BMI | 200, 400 |

The HTML pages and JSON API reuse the same controller and business logic.

## Search, Filter and Sort

The doctor list and JSON API support the following query parameters:

| Parameter | Description |
|---|---|
| q | Case-insensitive search by name, specialty or room |
| specialty | Filter by medical specialty |
| sort | fullName, experienceYears or slotMinutes |
| order | asc or desc |

Example:

```text
/api/doctors?q=a&specialty=Cardiology&sort=experienceYears&order=desc
```

Invalid filter or sorting parameters return HTTP 400.

## Business Rule

Each doctor must have a unique room.

Room numbers are checked in the service layer when creating or updating a doctor.

If the room is already assigned to another doctor, the service throws a ROOM_CONFLICT error. The centralized error handler converts it into an HTTP 409 Conflict response.

## Custom Middleware

| Middleware | Responsibility |
|---|---|
| logger.js | Logs HTTP method, URL, status and response time |
| validate.js | Validates input using a reusable schema |
| load-doctor.js | Loads a doctor by ID or returns a 404 error |
| not-found.js | Handles unknown routes |
| error-handler.js | Handles errors and returns HTML or JSON responses |

## Security and Validation

- Input validation is implemented on both the client and server.
- The same validation schema is used for creating and updating doctors.
- EJS escaped output is used to display user-provided data.
- Invalid forms display error messages and preserve submitted values.
- Successful CRUD operations use the Post/Redirect/Get pattern.
- Internal server errors do not expose stack traces to users.

An XSS test was performed using a script tag as a doctor's name. The input was displayed as text instead of being executed.

## Testing

Run the original BMI unit tests:

```bash
npm test
```

Example API requests:

```bash
curl http://localhost:3000/api/doctors

curl "http://localhost:3000/api/doctors?sort=experienceYears&order=desc"

curl "http://localhost:3000/api/calculate?weight=70&height=175&age=20"

curl -i http://localhost:3000/api/doctors/invalid-id

curl -i "http://localhost:3000/api/doctors?sort=invalid"
```

Manual testing covers:

- Doctor CRUD operations
- Search, filtering and sorting
- Input validation
- Duplicate room conflict
- JSON API responses
- BMI calculation
- 404 error handling
- XSS protection in rendered views

## Decisions

I used Express Router to separate application endpoints into independent modules. I separated controllers, services and repositories to make the application easier to maintain. JSON file storage was retained so that the repository can later be replaced with a database. I used a reusable validation middleware to avoid duplicating validation logic. EJS was selected to generate dynamic HTML pages on the server.

## Assignment 2 Screenshots

### Doctor List

![Doctor List](screenshots/a2/doctors-list.png)

### Search, Filter and Sort

![Search and Filter](screenshots/a2/doctors-filter.png)

### Server-Side Validation Errors

![Validation Errors](screenshots/a2/validation-errors.png)

### Doctor Details

![Doctor Details](screenshots/a2/doctor-details.png)

### 404 Error Page

![404 Error](screenshots/a2/error-404.png)

### XSS Security Test

![XSS Test](screenshots/a2/xss-test.png)

## Assignment 1

The original BMI calculator was developed using native Node.js without Express.

It included BMI calculation, input validation, calculation history and seven unit tests.

The original implementation is available under the Git tag `a1-final`.

The BMI calculation logic and original unit tests are preserved in Assignment 2.

The calculation history feature is available in the original Assignment 1 version.
