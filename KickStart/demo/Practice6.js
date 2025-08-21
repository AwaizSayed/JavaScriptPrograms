let express = require("express");
let app = express();

app.get("/hello",(req,res)=>{

    return res.send("My hello file");

});

app.listen(3050,()=>{console.log("Active...............");});

