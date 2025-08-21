const fs = require('fs');

fs.readFile('example.txt', 'utf8', (err, data) => {
    if (err) throw err;
    const lines = data.split('\n').length;
    console.log(`Line count: ${lines}`);
});
