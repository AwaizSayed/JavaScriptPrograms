//-----------------------------------------IMPORT-----------------------------------------
let express = require("express");

//-----------------------------------------INITIALIZE-----------------------------------------
let app = express();

//-----------------------------------------MIDDLEWARE-----------------------------------------
app.use((req,res,next)=>{

    if(!req.query.name)
    {
        req.query.name = "Guest";
    }
    console.log(req.url);
    next()

});

app.use((req,res,next)=>{

    if(req.url == "/user/middleware" && !req.query.salary)
    {
        req.query.salary = 2000;
    }
    next();

});

//-----------------------------------------ROUTING-----------------------------------------
app.get("/user/middleware",(req,res)=>{

    return res.send(req.query);

});

app.get("/user/middleware1",(req,res)=>{

    return res.send(req.query);

});

//-----------------------------------------SERVER-----------------------------------------
app.listen(3046,()=>{

    console.log("Active......");

});
