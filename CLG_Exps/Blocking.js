const fs = require('fs');
const data = fs.readFileSync('example.txt', 'utf8');
console.log(data);
console.log('This comes after reading the file synchronously.');
