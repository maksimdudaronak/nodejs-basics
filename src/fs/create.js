import fs from "node:fs/promises";
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const create = async (file = 'files/fresh.txt', data = 'I am fresh and young') => {
    const __filepath = fileURLToPath(import.meta.url);
    const __pathname = path.dirname(__filepath)
    const pathFile = path.join(__pathname, file);

    try {
        await fs.writeFile(pathFile, data, {flag: 'wx'});
    } catch {
        throw new Error('FS operation failed');
    }
};

await create();
