import fs from 'node:fs/promises';
import path from "node:path";

const remove = async (filePath = './files/fileToRemove.txt') => {
    const pathFile = path.resolve(filePath);

    try {
        await fs.unlink(pathFile);
    } catch {
        throw new Error('FS operation failed');
    }
};

await remove();
