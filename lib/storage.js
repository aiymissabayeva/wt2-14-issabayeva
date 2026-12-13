const fs = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');

const filePath = path.join(__dirname, '../data/history.json');

let queue = Promise.resolve();

async function readHistory() {
    try {
        const data = await fs.readFile(filePath, 'utf8');
        const history = JSON.parse(data);

        if (!Array.isArray(history)) {
            throw new Error('Invalid history format');
        }

        return history;
    } catch (error) {
        if (error.code === 'ENOENT') {
            return [];
        }

        throw error;
    }
}

async function writeHistory(history) {
    await fs.mkdir(path.dirname(filePath), {
        recursive: true
    });

    await fs.writeFile(
        filePath,
        JSON.stringify(history, null, 2),
        'utf8'
    );
}

function addHistory(input, result) {
    const task = queue.then(async () => {
        const history = await readHistory();

        const record = {
            id: crypto.randomUUID(),
            input: input,
            result: result,
            createdAt: new Date().toISOString()
        };

        history.unshift(record);

        await writeHistory(history);

        return record;
    });

    queue = task.catch(() => {});

    return task;
}

function clearHistory() {
    const task = queue.then(async () => {
        await readHistory();
        await writeHistory([]);
    });

    queue = task.catch(() => {});

    return task;
}

function getHistory(limit = 20) {
    const task = queue.then(async () => {
        const history = await readHistory();

        return history.slice(0, limit);
    });

    queue = task.catch(() => {});

    return task;
}

module.exports = {
    addHistory,
    getHistory,
    clearHistory
};