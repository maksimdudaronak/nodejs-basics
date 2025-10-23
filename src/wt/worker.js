import { parentPort } from 'node:worker_threads';

const nthFibonacci = (n) => n < 2 ? n : nthFibonacci(n - 1) + nthFibonacci(n - 2);

const sendResult = (n) => {
    try {
        const result = nthFibonacci(n);
        parentPort.postMessage(result);
    } catch {
        parentPort.postMessage({error: true});
    }
};
parentPort.on('message', (n) => {sendResult(n);});

