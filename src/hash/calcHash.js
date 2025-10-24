import { createReadStream } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const calculateHash = async () => {
    const filePath = path.join(__dirname, 'files/fileToCalculateHashFor.txt');

        const hash = createHash('sha256');
        const read = createReadStream(filePath);

        hash.setEncoding('hex')

        read.on('end', () => {
            hash.end()
            console.log('SHA256 hash:', hash.read());
        })

        read.on('error', (error) => {
            read.destroy();
            throw new Error("Stream has been closed with error", error);
        })

        read.on("close", () => {
            console.log("Stream has been closed");
        });


        read.pipe(hash);
};

await calculateHash();
