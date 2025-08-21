let express = require("express");
let app = express();

app.get("/b",(req,res)=>{
    return res.send("hello");
})

app.listen(3004,()=>{console.log("active....")})