import { Transform } from 'node:stream';
import { createInterface } from 'node:readline';
import { stdin, stdout } from 'node:process';

const transform = async () => {
    const rl = createInterface({ input: stdin });

    const reverseStream = new Transform({
        transform(chunk, encoding, callback) {
            const input = chunk.toString().trim();
            const reversed = input.split('').reverse().join('') + '\n';
            callback(null, reversed);
        }
    });

    rl.on('line', (line) => {
        reverseStream.write(line + '\n');
    });

    rl.on('close', () => {
        reverseStream.end();
    });

    reverseStream.pipe(stdout);
};

await transform();
