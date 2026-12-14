# Assignment 1 - BMI Calculator

**Student:** Aiym Issabayeva  
**Variant 14:** Clinic Appointments

## Description

A simple BMI calculator built with Node.js, HTML and CSS.
The user enters weight, height and age to calculate BMI,
its category and healthy weight range.

The application also validates inputs and saves calculation history.

## How to run

Requirements: Node.js 24 and npm.

```bash
npm install
npm start
```

Open http://localhost:3000 in your browser.

The default PORT is 3000.

## Testing

```bash
npm test
```

All 7 tests passed.

## Endpoints

| Method | Path | Description |
|---|---|---|
| GET | / | Main page |
| GET | /style.css | CSS styles |
| POST | /calculate | Calculate BMI |
| GET | /api/calculate | Calculate BMI in JSON |
| GET | /api/history | Get history |
| DELETE | /api/history | Clear history |
| GET | /history | History page |
| GET | /about | Student information |

## Decisions

I used native Node.js without Express.
The code is divided into modules to make it easier to understand.
History is stored in a JSON file using asynchronous operations.
Input validation is implemented on both the client and server.

## Screenshots

### BMI Calculator Form

![Form](screenshots/form.png)

### Calculation Result

![Result](screenshots/result.png)

### Validation Error (400)

![Validation Error](screenshots/validation-error.png)

### API Calculation in Postman

![API Calculation](screenshots/api-calculate.png)

### Calculation History

![History](screenshots/history.png)

### Unit Tests

![Tests](screenshots/tests.png)