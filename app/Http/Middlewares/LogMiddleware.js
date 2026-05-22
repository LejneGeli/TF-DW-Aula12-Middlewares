import fs from 'fs';
import path from 'path';

export default function LogMiddleware(request, response, next) {
    const date = new Date().toISOString();
    const method = request.method;
    const route = request.originalUrl;

    const log = `[${date}] ${method} :: ${route}`;

    console.log(log);

    const logsDir = path.resolve(process.cwd(), 'storage', 'logs');
    const logFile = path.join(logsDir, 'log.txt');

    fs.mkdirSync(logsDir, { recursive: true });
    fs.appendFileSync(logFile, `${log}\n`);

    next();
}