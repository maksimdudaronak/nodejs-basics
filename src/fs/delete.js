import fs from 'node:fs/promises';
import path from "node:path";
import { fileURLToPath } from 'node:url';

const remove = async (filePath = 'files/fileToRemove.txt') => {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);
    const pathFile = path.join(__dirname, filePath);

    try {
        await fs.unlink(pathFile);
    } catch {
        throw new Error('FS operation failed');
    }
};

await remove();
