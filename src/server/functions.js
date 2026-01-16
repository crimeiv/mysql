"use strict";

function escape(value) {
    if (value === null || value === undefined) {
        return 'NULL';
    }

    if (typeof value === 'number') {
        if (!isFinite(value)) {
            throw new Error('Cannot escape non-finite number');
        }

        return String(value);
    }

    if (typeof value === 'boolean') {
        return value ? '1' : '0';
    }

    return `'${db.escapeString(String(value))}'`;
}

function format(sql, params) {
    if (!params || params.length === 0) {
        return sql;
    }

    let index = 0;
    const out = sql.replace(/\?/g, () => {
        if (index >= params.length) {
            throw new Error('Not enough parameters provided for SQL query');
        }

        return escape(params[index++]);
    });

    if (index !== params.length) {
        throw new Error('Too many parameters provided for SQL query');
    }

    return out;
}

exportFunction('query', function query(statement, params) {
    const formatted = format(statement, params);
    const result = db.query(formatted);

    return result;

});

exportFunction('exec', function exec(statement, params) {
    const formatted = format(statement, params);
    const result = db.query(formatted);
});

exportFunction('execFile', function execPath(path) {
    const content = loadTextFile(path);
    const statements = content
        .replace(/^\uFEFF/, '') // Remove BOM if present
        .replace(/\r\n/g, '\n') // Normalize line endings
        .replace(/--.*$/gm, '') // Remove single-line comments
        .replace(/\/\*[\s\S]*?\*\//g, '') // Remove multi-line comments
        .split(';')
        .map(s => s.trim())
        .filter(s => s.length > 0);

    for (const statement of statements) {
        try {
            exec(statement);
        } catch (error) {
            console.error(`Error executing statement: ${statement}\n${error}`);
        }
    }
});

exportFunction('single', function single(statement, params) {
    const result = query(statement, params);
    return result;
});

exportFunction('all', function all(statement, params) {
    const result = query(statement, params);
    try {
        const rows = [];
        if (!result || result.numRows === 0) {
            return rows;
        }

        for (let index = 0; index < result.numRows; index++) {
        }

        return rows;
    } finally {
        result.free();
    }
});

exportFunction('scalar', function scalar(statement, params) {
});