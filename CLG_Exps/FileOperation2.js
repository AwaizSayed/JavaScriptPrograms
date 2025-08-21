const fs = require('fs');

fs.stat('example.txt', (err, stats) => {
    if (err) {
        console.log('File does not exist');
    } else {
        console.log('File exists');
    }
});
