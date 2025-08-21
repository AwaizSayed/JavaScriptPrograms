let exp = require("express");
let app = exp();

app.get("/Awaiz",(req,res)=>{

    return res.send("Hello world");

});

app.listen(3001,()=>{console.log("Active...............");});