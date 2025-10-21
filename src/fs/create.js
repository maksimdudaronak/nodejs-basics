import fs from "node:fs/promises";
import path from 'node:path';

const create = async (file = './files/fresh.txt',data = 'I am fresh and young') => {
    const pathFile = path.resolve(file);

    try {
        await fs.writeFile(pathFile, data, {flag: 'wx'});
    } catch {
        throw new Error('FS operation failed');
    }
};

await create();
