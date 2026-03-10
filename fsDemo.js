import fs from 'fs';

// Asynchronous version
fs.readFile('./test.txt', 'utf8', (err, data) => {
    if (err) throw err;
    console.log(data);
});

// Syncrhonous version
const data = fs.readFileSync('./test.txt', 'utf8');
console.log(data);