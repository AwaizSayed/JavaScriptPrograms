let express = require("express");
let app = express();

app.get("/user/get",(req,res)=>{

    return res.send("Hello get");

});

app.post("/user/post",(req,res)=>{

    return res.send("Hello post");

});

app.put("/user/put",(req,res)=>{

    return res.send("Hello put");

});

app.delete("/user/delete",(req,res)=>{

    return res.send("Hello delete");

});

app.listen(3046,()=>{

    console.log("Active...........");

});