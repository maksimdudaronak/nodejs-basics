import { Worker } from 'node:worker_threads';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const performCalculations = async () => {
    const numCores = os.cpus().length;
    console.log(numCores);

    const workerTasks = Array.from({length: numCores}, (_,index) => {
        return new Promise((resolve) => {
            const worker = new Worker(path.join(__dirname, 'worker.js'));

            const input = 10 + index;
            worker.postMessage(input);

            worker.on('message', (msg) => {
                resolve({ status: 'resolved', data: msg});
            })

            worker.on('error', () => {
                resolve({ status: 'error', data: null});
            })

            worker.on('exit', (code) => {
                if (code !== 0) {
                    resolve({ status: 'error', data: null });
                }
            });
        });
    });
    const settledResults = await Promise.all(workerTasks);
    console.log(settledResults);
};

await performCalculations();
