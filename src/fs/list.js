import path from 'node:path';
import fs from "node:fs/promises";
import { fileURLToPath } from 'node:url';

const list = async (dirPath = 'files') => {
    const __filepath = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filepath);
    const resolvedPath = path.join(__dirname, dirPath);

    try {
        const files = await fs.readdir(resolvedPath);
        console.log(files);
    } catch {
        throw new Error('FS operation failed');
    }
};

await list();
