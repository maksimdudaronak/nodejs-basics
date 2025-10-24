import { createReadStream } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const read = async () => {
    const filePath = path.join(__dirname, 'files/fileToRead.txt');
    const readStream = createReadStream(filePath, {encoding: 'utf-8'});

    readStream.on('error', (err) => {
        console.error('Error reading file:', err.message);
    });
    readStream.on('end', () => {
        console.log('Finished reading file.');
    });

    readStream.pipe(process.stdout);
};

await read();
