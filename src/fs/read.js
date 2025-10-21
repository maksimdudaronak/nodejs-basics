import fs from 'node:fs/promises';
import path from 'node:path';

const read = async (filePath = './files/fileToRead.txt') => {
    const resolvedPath = path.resolve(filePath);

    try {
        const content = await fs.readFile(resolvedPath, 'utf-8');
        console.log(content);
    } catch {
        throw new Error('FS operation failed');
    }
};

await read();
