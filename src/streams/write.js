import { createWriteStream } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const write = () => {
    const filePath = path.join(__dirname, 'files/fileToWrite.txt');
    const writeStream = createWriteStream(filePath, { encoding: 'utf-8' });

    process.stdin.on('error', (err) => {
        console.error('Error reading from stdin:', err.message);
    });

    writeStream.on('error', (err) => {
        console.error('Error writing to file:', err.message);
    });

    process.stdin.pipe(writeStream);

    writeStream.on('finish', () => {
        console.log('Data written to file successfully.');
    });

    console.log(`Press CTRL+C to exit
Press Enter to Save`);

};

await write();
