import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const read = async (filePath = 'files/fileToRead.txt') => {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);
    const resolvedPath = path.join(__dirname, filePath);

    try {
        const content = await fs.readFile(resolvedPath, 'utf-8');
        console.log(content);
    } catch {
        throw new Error('FS operation failed');
    }
};

await read();
