const fs = require('fs');

fs.access('example.txt', fs.constants.R_OK | fs.constants.W_OK, (err) => {
    console.log(err ? 'No permission!' : 'File is readable and writable');
});
