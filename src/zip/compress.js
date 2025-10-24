import { createReadStream, createWriteStream } from 'node:fs';
import { createGzip } from 'node:zlib';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const compress = async () => {
    const inputPath = path.join(__dirname, 'files/fileToCompress.txt');
    const outputPath = path.join(__dirname, 'files/archive.gz');

    const readStream = createReadStream(inputPath);
    const gzipStream = createGzip();
    const writeStream = createWriteStream(outputPath);

    readStream
        .on('error', (err) => console.error('Read error:', err.message))
        .pipe(gzipStream)
        .on('error', (err) => console.error('Compression error:', err.message))
        .pipe(writeStream)
        .on('finish', () => console.log('File compressed successfully.'));
};

await compress();
