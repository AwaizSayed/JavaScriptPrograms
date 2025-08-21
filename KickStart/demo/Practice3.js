let express = require("express");
let app = express();

app.get("/h",(req,res)=>{

    return res.send("Hello");

});

app.listen(3002,()=>{console.log("active........");});