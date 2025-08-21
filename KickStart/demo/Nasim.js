let express = require("express");
let app = express();

app.get("/Nasim",(req,res)=>{

    res.send("Hello Nasim");

});

app.listen(3002,()=>{

    console.log("Nasim Active................................");
    
});