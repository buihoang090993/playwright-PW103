import * as fs from 'node:fs';
import * as path from 'node:path';

export function getConfig(configFile: string) {
    const env = process.env.ENV; // fallback
    const raw = fs.readFileSync(path.resolve(`src/data/${env}-${configFile}.json`), 'utf-8');
    const testDataJson = JSON.parse(raw);
    return testDataJson;
}