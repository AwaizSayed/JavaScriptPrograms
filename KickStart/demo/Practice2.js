let express = require("express");
let app = express();

app.get("/Figure",(req,res)=>{

    return res.send("Practice 3");

});

app.listen(3045,()=>{console.log("Active..................");});