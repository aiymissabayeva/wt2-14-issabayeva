const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');

const { calculateBMI } = require('./lib/calculator');
const { validateInput } = require('./lib/validate');

const {
    sendHtml,
    sendJson,
    parseQuery,
    readBody
} = require('./lib/http-utils');

const {
    addHistory,
    getHistory,
    clearHistory
} = require('./lib/storage');

const PORT = process.env.PORT || 3000;

const STUDENT_NAME = 'Aiym Issabayeva';
const STUDENT_ID = '253168';

function escapeHtml(value) {
    return String(value ?? '')
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}

function renderPage(title, content) {
    return `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport"
                  content="width=device-width, initial-scale=1.0">
            <title>${title}</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <main class="container">
                <h1>${title}</h1>
                ${content}
            </main>
            <footer>
                ${escapeHtml(STUDENT_NAME)} |
                Student ID: ${escapeHtml(STUDENT_ID)}
            </footer>
        </body>
        </html>
    `;
}

function renderErrors(input, errors) {
    return renderPage('BMI Calculator', `
        <p class="error">Please correct the following errors.</p>
        <p>
        Entered values:
        Weight: ${escapeHtml(input.weight)},
        Height: ${escapeHtml(input.height)},
        Age: ${escapeHtml(input.age)}
        </p>

        <form action="/calculate" method="POST">

            <label for="weight">Weight (kg)</label>
            <input type="number" id="weight" name="weight"
                   min="1" max="500" step="any" required
                   value="${escapeHtml(input.weight)}">
            <p class="error">${escapeHtml(errors.weight)}</p>

            <label for="height">Height (cm)</label>
            <input type="number" id="height" name="height"
                   min="50" max="250" step="any" required
                   value="${escapeHtml(input.height)}">
            <p class="error">${escapeHtml(errors.height)}</p>

            <label for="age">Age</label>
            <input type="number" id="age" name="age"
                   min="1" max="120" step="1" required
                   value="${escapeHtml(input.age)}">
            <p class="error">${escapeHtml(errors.age)}</p>

            <button type="submit">Calculate BMI</button>
        </form>

        <a href="/">Back to home</a>
    `);
}

function renderResult(input, result) {
    return renderPage('BMI Result', `
        <p>Weight: ${input.weight} kg</p>
        <p>Height: ${input.height} cm</p>
        <p>Age: ${input.age}</p>

        <h2>BMI: ${result.bmi}</h2>

        ${result.category ? `
            <h2 class="${result.category}">
                Category: ${result.category}
            </h2>

            <p>
                Healthy weight range:
                ${result.healthyWeightKg.min} -
                ${result.healthyWeightKg.max} kg
            </p>
        ` : `
            <p>${result.message}</p>
        `}

        <nav>
            <a href="/">Calculate again</a>
            <a href="/history">Last 10 calculations</a>
        </nav>
    `);
}

function renderHistory(history) {
    const items = history.map(record => `
        <li>
            <p>Weight: ${record.input.weight} kg</p>
            <p>Height: ${record.input.height} cm</p>
            <p>Age: ${record.input.age}</p>
            <p>BMI: ${record.result.bmi}</p>
            <p>Category: ${record.result.category ?? 'Not applicable'}</p>
            <p>${escapeHtml(record.createdAt)}</p>
        </li>
    `).join('');

    return renderPage('Calculation History', `
        ${history.length === 0
            ? '<p>No calculations yet.</p>'
            : `<ol>${items}</ol>`
        }

        <a href="/">Calculate again</a>
    `);
}

const allowedMethods = {
    '/': ['GET'],
    '/style.css': ['GET'],
    '/calculate': ['POST'],
    '/api/calculate': ['GET'],
    '/api/history': ['GET', 'DELETE'],
    '/about': ['GET'],
    '/history': ['GET']
};

const server = http.createServer(async (req, res) => {
    const start = performance.now();

    const url = new URL(req.url, 'http://localhost');
    const pathname = url.pathname;
    const method = req.method;

    res.on('finish', () => {
        const duration = performance.now() - start;

        console.log(
            `${new Date().toISOString()} ${method} ` +
            `${pathname} ${res.statusCode} ${duration.toFixed(1)}ms`
        );
    });

    try {
        const allowed = Object.hasOwn(allowedMethods, pathname)
            ? allowedMethods[pathname]
            : null;

        // 404 Not Found
        if (!allowed) {
            if (pathname.startsWith('/api/')) {
                return sendJson(res, 404, {
                    error: 'Not Found'
                });
            }

            return sendHtml(res, 404,
                renderPage('404 Not Found', '<a href="/">Home</a>')
            );
        }

        // 405 Method Not Allowed
        if (!allowed.includes(method)) {
            res.setHeader('Allow', allowed.join(', '));

            if (pathname.startsWith('/api/')) {
                return sendJson(res, 405, {
                    error: 'Method Not Allowed'
                });
            }

            return sendHtml(res, 405,
                renderPage('405 Method Not Allowed', '<a href="/">Home</a>')
            );
        }

        // GET /
        if (pathname === '/') {
            const html = await fs.readFile(
                path.join(__dirname, 'public/index.html'),
                'utf8'
            );

            return sendHtml(res, 200, html);
        }

        // GET /style.css
        if (pathname === '/style.css') {
            const css = await fs.readFile(
                path.join(__dirname, 'public/style.css'),
                'utf8'
            );

            res.writeHead(200, {
                'Content-Type': 'text/css; charset=utf-8'
            });

            return res.end(css);
        }

        // POST /calculate
        if (pathname === '/calculate') {
            const input = await readBody(req);
            const validation = validateInput(input);

            if (!validation.ok) {
                return sendHtml(res, 400,
                    renderErrors(input, validation.errors)
                );
            }

            const result = calculateBMI(validation.values);

            await addHistory(validation.values, result);

            return sendHtml(res, 200,
                renderResult(validation.values, result)
            );
        }

        // GET /api/calculate
        if (pathname === '/api/calculate') {
            const input = parseQuery(req);
            const validation = validateInput(input);

            if (!validation.ok) {
                return sendJson(res, 400, {
                    error: 'ValidationError',
                    details: validation.errors
                });
            }

            const result = calculateBMI(validation.values);

            const record = await addHistory(
                validation.values,
                result
            );

            return sendJson(res, 200, {
                input: validation.values,
                result: result,
                calculatedAt: record.createdAt
            });
        }

        // GET /api/history
        if (pathname === '/api/history' && method === 'GET') {
            const rawLimit = url.searchParams.get('limit');
            const limit = rawLimit === null ? 20 : Number(rawLimit);

            if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
                return sendJson(res, 400, {
                    error: 'Limit must be an integer between 1 and 100'
                });
            }

            const history = await getHistory(limit);

            return sendJson(res, 200, history);
        }

        // DELETE /api/history
        if (pathname === '/api/history' && method === 'DELETE') {
            await clearHistory();

            res.writeHead(204);
            return res.end();
        }

        // GET /history
        if (pathname === '/history') {
            const history = await getHistory(10);

            return sendHtml(res, 200, renderHistory(history));
        }

        // GET /about
        if (pathname === '/about') {
            return sendHtml(res, 200, renderPage('About', `
                <p>Name: ${escapeHtml(STUDENT_NAME)}</p>
                <p>Student ID: ${escapeHtml(STUDENT_ID)}</p>
                <p>Variant: 14</p>
                <p>Domain: Clinic Appointments</p>
                <p>Assignment 1: Server-Side Fundamentals</p>

                <a href="/">Back to home</a>
            `));
        }

    } catch (error) {
        if (error.statusCode === 413) {
            res.setHeader('Connection', 'close');

            return sendHtml(res, 413,
                renderPage('413 Payload Too Large',
                    '<p>Request body must not exceed 10 KB.</p>'
                )
            );
        }

        console.error(error);

        if (pathname.startsWith('/api/')) {
            return sendJson(res, 500, {
                error: 'Internal Server Error'
            });
        }

        return sendHtml(res, 500,
            renderPage('500 Internal Server Error',
                '<p>Something went wrong.</p>'
            )
        );
    }
});

server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});