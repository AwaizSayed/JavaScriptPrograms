let express = require("express");
let app = express();

app.get("/xyz",(req,res) => {
    res.send("Hello");
});

app.listen(3001,() => {console.log("Connected");});
