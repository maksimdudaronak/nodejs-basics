import fs from 'node:fs/promises';
import { constants } from 'node:fs';
import path from "node:path";
import { fileURLToPath } from 'node:url';

const rename = async (oldPath = 'files/wrongFilename.txt', newPath= 'files/properFilename.md') => {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);
    const resolvedPathOld = path.join(__dirname, oldPath);
    const resolvedPathNew = path.join(__dirname, newPath);

    try {
        await fs.access(resolvedPathNew, constants.F_OK);
        throw new Error('FS operation failed');
    } catch (error) {
        if (error.code !== 'ENOENT') {
            throw new Error('FS operation failed');
        }
    }

    try {
        await fs.access(resolvedPathOld, constants.F_OK);
    } catch (err) {
        throw new Error('FS operation failed');
    }

    try {
        await fs.rename(resolvedPathOld, resolvedPathNew);
    } catch {
        throw new Error('FS operation failed');
    }
};

await rename();
