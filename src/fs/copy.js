import fs from 'node:fs/promises';
import path from 'node:path';

const copy = async (src = './files', dest = './files_copy', isRoot = true) => {
    const resolvedSrc = path.resolve(src);
    const resolvedDest = path.resolve(dest);

    if (isRoot) {
        try {
            await fs.access(resolvedSrc);
        } catch {
            throw new Error('FS operation failed');
        }

        try {
            await fs.access(resolvedDest);
            throw new Error('FS operation failed');
        } catch (err) {
            if (err.code !== 'ENOENT') {
                throw new Error('FS operation failed');
            }
        }
    }

    await fs.mkdir(resolvedDest, { recursive: true });
    const files = await fs.readdir(resolvedSrc, { withFileTypes: true });

    for (const file of files) {
        const srcPath = path.join(resolvedSrc, file.name);
        const destPath = path.join(resolvedDest, file.name);

        if (file.isDirectory()) {
            await copy(srcPath, destPath, false);
        } else {
            await fs.copyFile(srcPath, destPath);
        }
    }
};

await copy();
