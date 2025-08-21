let express = require("express");
let app = express();

app.get("/home",(req,res) => {
    res.send("<h1>Practice</h1>");
});

app.listen(3001,() => {
    console.log("Connected");
});