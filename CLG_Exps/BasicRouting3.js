const fs = require('fs');

fs.readFile('E:\\Awaiz Sayed\\CLG_Exps\\example.txt', 'utf8', (err, data) => {
    if (err) {
        console.error('File not found!', err);
        return;
    }
    console.log(data);
});
