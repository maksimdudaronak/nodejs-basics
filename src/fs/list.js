import path from 'node:path';
import fs from "node:fs/promises";

const list = async (dirPath = './files') => {
    const resolvedPath = path.resolve(dirPath);

    try {
        const files = await fs.readdir(resolvedPath);
        console.log(files);
    } catch {
        throw new Error('FS operation failed');
    }
};

await list();
