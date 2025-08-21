let e = require("express");
let app = e();

app.get("/n",(req,res)=>{

    return res.send("Hello");

})

app.listen(3002,()=>{console.log("active")})