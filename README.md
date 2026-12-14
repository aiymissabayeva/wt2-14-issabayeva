# Clinic Appointments - BMI Calculator

## Assignment 1: Server-Side Programming Fundamentals with Node.js

- Student: Aiym Issabayeva
- Student ID: 253168
- Variant: 14
- Domain: Clinic Appointments

## Project Description

This project is a BMI calculator built using native Node.js without Express or external dependencies.

The user enters weight, height and age. The server validates the input, calculates BMI, determines the BMI category and provides a healthy weight range.

For users under 18, the application displays a message explaining that adult BMI categories do not apply.

## Features

- BMI calculation and classification
- Healthy weight range calculation
- Client-side and server-side validation
- HTML and JSON responses
- Calculation history stored in a JSON file
- Asynchronous file operations
- HTTP error handling
- Request logging
- Responsive user interface
- Unit tests

## Technologies

- Node.js 24.x
- JavaScript (CommonJS)
- HTML and CSS
- Git and GitHub
- Postman

## Installation and Running

Clone the repository:

```bash
git clone https://github.com/aiymissabayeva/wt2-14-issabayeva.git
cd wt2-14-issabayeva
```

Install the project:

```bash
npm install
```

Run unit tests:

```bash
npm test
```

Start the server:

```bash
npm start
```

Open http://localhost:3000 in your browser.

For development mode:

```bash
npm run dev
```

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| PORT | 3000 | HTTP server port |

## Project Structure

```text
wt2-14-issabayeva/
├── lib/
│   ├── calculator.js
│   ├── validate.js
│   ├── storage.js
│   └── http-utils.js
├── public/
│   ├── index.html
│   └── style.css
├── tests/
│   └── calculator.test.js
├── data/
│   └── history.json
├── screenshots/
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
├── .env.example
├── AI_USAGE.md
└── README.md
```

The history.json file is generated automatically by the server.

## API Endpoints

| Method | Endpoint | Description | Status Codes |
|---|---|---|---|
| GET | / | Display the BMI form | 200 |
| GET | /style.css | Load CSS styles | 200 |
| POST | /calculate | Calculate BMI from form data | 200, 400, 413 |
| GET | /api/calculate | Calculate BMI using query parameters | 200, 400 |
| GET | /api/history | Return calculation history | 200, 400 |
| DELETE | /api/history | Clear calculation history | 204 |
| GET | /history | Display the last 10 calculations | 200 |
| GET | /about | Display project and student information | 200 |

Unknown routes return 404. Unsupported HTTP methods return 405. Internal server errors return 500.

## Input Validation

| Field | Type | Allowed Range |
|---|---|---|
| Weight (kg) | Number | 1–500 |
| Height (cm) | Number | 50–250 |
| Age | Integer | 1–120 |

The maximum request body size is 10 KB.

## API Example

GET /api/calculate?weight=70&height=175&age=20

Example response:

```json
{
    "input": {
        "weight": 70,
        "height": 175,
        "age": 20
    },
    "result": {
        "bmi": 22.9,
        "category": "normal",
        "healthyWeightKg": {
            "min": 56.7,
            "max": 76.3
        }
    },
    "calculatedAt": "2026-12-13T20:19:29.076Z"
}
```

## Testing

The calculator is tested using the built-in Node.js test runner and assert module.

The unit tests cover typical inputs, BMI categories, boundary values and users under 18.

HTTP endpoints are tested using Postman, the browser and curl.

## Screenshots

### 1. BMI Calculator Form

![BMI Form](screenshots/form.png)

### 2. Calculation Result

![BMI Result](screenshots/result.png)

### 3. Validation Error — 400 Bad Request

![Validation Error](screenshots/validation-error.png)

### 4. API Testing in Postman

![Postman](screenshots/api-calculate.png)

### 5. Calculation History

![History](screenshots/history.png)

### 6. Unit Tests

![Unit Tests](screenshots/tests.png)

## Decisions

I used native Node.js to understand how HTTP servers work without frameworks.
The calculator, validation, storage and HTTP utilities are separated into modules to make the code easier to maintain.
I used asynchronous file operations and a promise queue to store calculation history safely.
Both client-side and server-side validation are implemented to prevent invalid input.
The calculator is a pure function so it can be tested independently.

## Conclusion

In this assignment, I learned how to create an HTTP server using native Node.js, handle requests and responses, validate user input, store data asynchronously and write unit tests.
