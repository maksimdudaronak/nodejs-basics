import { createReadStream, createWriteStream } from 'node:fs';
import { createGunzip } from 'node:zlib';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const decompress = async () => {
    const inputPath = path.join(__dirname, 'files/archive.gz');
    const outputPath = path.join(__dirname, 'files/fileToCompress.txt');

    const readStream = createReadStream(inputPath);
    const gunzipStream = createGunzip();
    const writeStream = createWriteStream(outputPath);

    readStream
        .on('error', (err) => console.error('Read error:', err.message))
        .pipe(gunzipStream)
        .on('error', (err) => console.error('Decompression error:', err.message))
        .pipe(writeStream)
        .on('finish', () => console.log('File decompressed successfully.'));
};

await decompress();
