// worker.js
let intervalId;

self.onmessage = function(e) {
    if (e.data === 'start') {
        intervalId = setInterval(() => {
            self.postMessage('tick');
        }, 30);
    } else if (e.data === 'stop') {
        clearInterval(intervalId);
    }
};