let express = require("express");
let app = express();

app.get("/Trial",(req,res)=>{

    return res.send("Hello Practice 2.");

});

app.listen(3005,()=>{console.log("Active1................");})