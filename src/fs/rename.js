import fs from 'node:fs/promises';
import { constants } from 'node:fs';
import path from "node:path";

const rename = async (oldPath = './files/wrongFilename.txt', newPath= './files/properFilename.md') => {
    const resolvedPathOld = path.resolve(oldPath);
    const resolvedPathNew = path.resolve(newPath);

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
