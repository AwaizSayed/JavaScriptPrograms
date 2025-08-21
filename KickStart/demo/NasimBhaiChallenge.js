let express = require("express");
let app = express();

app.get("/NasimBhai",(req,res)=>{

    return res.send("<h1>Nasim Bhai mere jaan</h1>");

});

app.listen(3002,()=>{
    
    console.log("Active............");

});